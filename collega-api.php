<?php
// Tunti - connects a device to a person's account, without passwords or codes to copy.
// 1. start:    the device (being installed) leaves a PKCE challenge and gets a short code to show
// 2. info:     tunti.eu/collega shows which device is asking; the person approves and signs in with Google
// 3. complete: the account page hands over the one-time code of that sign-in
// 4. poll:     the device collects it. Without the verifier, which never leaves the device, that code is worth nothing.
// Nothing is kept: a request lives 10 minutes in a private folder outside the site, then it is deleted.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
function out($a, $status = 200) { http_response_code($status); echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(['ok' => false, 'error' => 'method'], 405);
$TTL = 600;
$a = (string)($_GET['a'] ?? '');
$b = json_decode((string)file_get_contents('php://input', false, null, 0, 8000), true);
if (!is_array($b)) out(['ok' => false, 'error' => 'bad request'], 400);
// the two calls a browser makes: only from this site's own pages
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== explode(':', (string)($_SERVER['HTTP_HOST'] ?? ''))[0]) out(['ok' => false, 'error' => 'origin'], 403);
if (($a === 'info' || $a === 'complete') && $origin === '') out(['ok' => false, 'error' => 'origin'], 403);

$dir = dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/')) . '/tunti-collega';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) { $dir = sys_get_temp_dir() . '/tunti-collega-' . substr(hash('sha256', __DIR__), 0, 12); if (!is_dir($dir) && !@mkdir($dir, 0700, true)) out(['ok' => false, 'error' => 'storage'], 500); }
if (random_int(1, 20) === 1) foreach (glob($dir . '/*') ?: [] as $f) if (@filemtime($f) < time() - 2 * $TTL) @unlink($f);

// how many requests one address may make in 10 minutes (the address itself is not kept, only a hash that changes every day)
function limit($dir, $what, $max) {
    $f = $dir . '/r-' . $what . '-' . substr(hash('sha256', date('Ymd') . __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 24);
    $h = fopen($f, 'c+'); if (!$h) return;
    flock($h, LOCK_EX); $t = array_filter(array_map('intval', explode(',', (string)stream_get_contents($h))), fn($x) => $x > time() - 600);
    if (count($t) >= $max) { fclose($h); out(['ok' => false, 'error' => 'too many requests'], 429); }
    $t[] = time(); ftruncate($h, 0); rewind($h); fwrite($h, implode(',', $t)); fclose($h);
}
function clean($s, $n) { $s = preg_replace('/[\x00-\x1F\x7F<>]+/u', ' ', (string)$s); return trim(mb_substr((string)$s, 0, $n)); }
$ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

if ($a === 'start') {
    limit($dir, 'start', 12);
    $ch = (string)($b['challenge'] ?? '');
    if (!preg_match('/^[A-Za-z0-9_-]{43}$/', $ch)) out(['ok' => false, 'error' => 'challenge'], 400);
    $secret = bin2hex(random_bytes(24));
    for ($i = 0; $i < 5; $i++) {
        $c = ''; for ($k = 0; $k < 8; $k++) $c .= $ABC[random_int(0, 30)];
        $h = @fopen("$dir/p-$c", 'x'); if (!$h) continue;
        fwrite($h, json_encode(['challenge' => $ch, 'name' => clean($b['name'] ?? '', 80), 'system' => clean($b['system'] ?? '', 80), 'secret' => hash('sha256', $secret), 'exp' => time() + $TTL, 'auth' => '']));
        fclose($h); @chmod("$dir/p-$c", 0600);
        out(['ok' => true, 'code' => substr($c, 0, 4) . '-' . substr($c, 4), 'secret' => $secret, 'ttl' => $TTL]);
    }
    out(['ok' => false, 'error' => 'storage'], 500);
}

if ($a === 'info' || $a === 'complete') limit($dir, 'look', 40);
$code = str_replace('-', '', strtoupper((string)($b['code'] ?? '')));
if (!preg_match('/^[' . $ABC . ']{8}$/', $code)) out(['ok' => false, 'error' => 'unknown'], 404);
$file = "$dir/p-$code";
$h = is_file($file) ? fopen($file, 'r+') : false;
if (!$h) out(['ok' => false, 'error' => 'unknown'], 404);
flock($h, LOCK_EX);
$p = json_decode((string)stream_get_contents($h), true);
if (!is_array($p) || $p['exp'] < time()) { fclose($h); @unlink($file); out(['ok' => false, 'error' => 'expired'], 404); }

if ($a === 'info') { if ($p['auth'] !== '') out(['ok' => false, 'error' => 'used'], 404); out(['ok' => true, 'name' => $p['name'], 'system' => $p['system'], 'challenge' => $p['challenge'], 'left' => $p['exp'] - time()]); }
if ($a === 'complete') {
    $ac = (string)($b['auth_code'] ?? '');
    if ($p['auth'] !== '' || !preg_match('/^[A-Za-z0-9._-]{8,300}$/', $ac)) out(['ok' => false, 'error' => 'refused'], 400);
    $p['auth'] = $ac; rewind($h); ftruncate($h, 0); fwrite($h, json_encode($p)); fclose($h);
    out(['ok' => true, 'name' => $p['name']]);
}
if ($a === 'poll') {
    if (!hash_equals($p['secret'], hash('sha256', (string)($b['secret'] ?? '')))) out(['ok' => false, 'error' => 'refused'], 403);
    if ($p['auth'] === '') out(['ok' => true, 'state' => 'wait']);
    fclose($h); @unlink($file);
    out(['ok' => true, 'state' => 'done', 'auth_code' => $p['auth']]);
}
out(['ok' => false, 'error' => 'unknown request'], 400);
