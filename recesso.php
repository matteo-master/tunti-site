<?php
// Tunti - online withdrawal (Dir. (EU) 2023/2673: art. 54-bis Codice del consumo, art. 106 bis TRLGDCU).
// The person writes a name, the e-mail of the purchase and the plan, then confirms: here the request gets a date,
// a time and a reference, is kept in a private folder outside the site, and is sent by e-mail to them and to us.
// The refund itself is made by us on Gumroad: nothing here touches payments.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
function out($a, $status = 200) { http_response_code($status); echo json_encode($a, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
// for us only: how many requests are kept, with reference and time and no personal data (the e-mails can end up in spam, this cannot)
if (isset($_SERVER['HTTP_X_TUNTI_STATO'])) {
    if (!hash_equals('b62756cc39b44389b61fb7b32364b8bc55b163a45ed2636db0101a90d5d1e66c', hash('sha256', (string)$_SERVER['HTTP_X_TUNTI_STATO']))) out(['ok' => false, 'error' => 'key'], 403);
    $list = [];
    foreach (glob(dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/')) . '/tunti-recesso/R*.txt') ?: [] as $f) $list[] = ['ref' => basename($f, '.txt'), 'at' => gmdate('c', (int)filemtime($f))];
    out(['ok' => true, 'count' => count($list), 'requests' => array_slice($list, -50)]);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(['ok' => false, 'error' => 'method'], 405);
// the service that sends the e-mails asks here for their words, once, with the token it has just been given
if (isset($_SERVER['HTTP_X_TUNTI_POSTA'])) {
    $b = json_decode((string)file_get_contents('php://input', false, null, 0, 500), true);
    $ref = (string)($b['ref'] ?? '');
    $f = dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/')) . '/tunti-recesso/t-' . $ref . '.json';
    $t = preg_match('/^R\d{6}-[0-9A-F]{6}$/', $ref) && is_file($f) ? json_decode((string)file_get_contents($f), true) : null;
    if (!is_array($t) || $t['until'] < time() || !hash_equals((string)$t['key'], hash('sha256', (string)$_SERVER['HTTP_X_TUNTI_POSTA']))) out(['ok' => false, 'error' => 'token'], 403);
    @unlink($f);
    out(['ok' => true, 'mails' => $t['mails']]);
}
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin === '' || parse_url($origin, PHP_URL_HOST) !== explode(':', (string)($_SERVER['HTTP_HOST'] ?? ''))[0]) out(['ok' => false, 'error' => 'origin'], 403);
$b = json_decode((string)file_get_contents('php://input', false, null, 0, 4000), true);
if (!is_array($b)) out(['ok' => false, 'error' => 'bad request'], 400);

$OWNER = 'tuntiintelligence@gmail.com';
$dir = dirname(rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? __DIR__), '/')) . '/tunti-recesso';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) out(['ok' => false, 'error' => 'storage'], 500);

function clean($s, $n) { $s = preg_replace('/[\x00-\x1F\x7F<>]+/u', ' ', (string)$s); return trim(mb_substr((string)$s, 0, $n)); }
// counts one more use today and says if it is still within the daily number (only a hash that changes every day is kept); null = it cannot count
function within($dir, $what, $who, $max) {
    foreach (glob($dir . '/l-*') ?: [] as $f) if (@filemtime($f) < time() - 2 * 86400) @unlink($f);
    $h = @fopen($dir . '/l-' . $what . '-' . substr(hash('sha256', date('Ymd') . __DIR__ . $who), 0, 24), 'c+'); if (!$h) return null;
    flock($h, LOCK_EX); $n = (int)stream_get_contents($h); $ok = $n < $max;
    if ($ok) { ftruncate($h, 0); rewind($h); fwrite($h, (string)($n + 1)); }
    fclose($h); return $ok;
}
// how many requests one address or one e-mail may make
function limit($dir, $what, $who, $max) { if (within($dir, $what, $who, $max) === false) out(['ok' => false, 'error' => 'too many requests'], 429); }
// a name is only letters, spaces and a little punctuation. Anybody can write here the e-mail of somebody else, so nothing in it may become a link
// or a telephone number in their mail: the rest is taken out and a full stop is always followed by a space. The withdrawal is never refused for this.
function person($s) { return clean(preg_replace(['/[^\p{L}\p{M}\s.,\x27\x{2019}\-]+/u', '/\.(?=\S)/u', '/\s+/u'], [' ', '. ', ' '], clean($s, 80)), 80); }
$name = person($b['name'] ?? '');
$email = strtolower(clean($b['email'] ?? '', 160));
$plan = ($b['plan'] ?? '') === 'pro' ? 'Pro' : 'Base';
$order = preg_replace('/[^A-Za-z0-9_=\-]/', '', clean($b['order'] ?? '', 32));
$lang = in_array($b['lang'] ?? '', ['it', 'en', 'es'], true) ? $b['lang'] : 'en';
if (preg_match_all('/\p{L}/u', $name) < 2) out(['ok' => false, 'error' => 'name'], 400);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) out(['ok' => false, 'error' => 'email'], 400);
limit($dir, 'ip', (string)($_SERVER['REMOTE_ADDR'] ?? ''), 10);
limit($dir, 'mail', $email, 3);

$when = new DateTime('now', new DateTimeZone('Europe/Madrid'));
$ref = 'R' . $when->format('ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));
$at = $when->format('d/m/Y H:i:s') . ' (Europe/Madrid)';
$T = [
    'it' => ['Recesso dal contratto Tunti: ricevuta', 'Abbiamo ricevuto il tuo recesso dal contratto.', 'Nome', 'E-mail dell\'acquisto', 'Piano', 'Ordine', 'Ricevuto il', 'Riferimento', 'Ti rimborsiamo entro 14 giorni con lo stesso metodo di pagamento. Se non hai chiesto tu il recesso, rispondi a questa e-mail.'],
    'en' => ['Withdrawal from the Tunti contract: receipt', 'We have received your withdrawal from the contract.', 'Name', 'E-mail of the purchase', 'Plan', 'Order', 'Received on', 'Reference', 'We will refund you within 14 days using the same payment method. If you did not ask for this, reply to this e-mail.'],
    'es' => ['Desistimiento del contrato de Tunti: acuse de recibo', 'Hemos recibido tu desistimiento del contrato.', 'Nombre', 'Correo de la compra', 'Plan', 'Pedido', 'Recibido el', 'Referencia', 'Te devolvemos el dinero en un plazo de 14 días con el mismo medio de pago. Si no lo has pedido tú, responde a este correo.'],
][$lang];
$text = $T[1] . "\n\n" . $T[2] . ': ' . $name . "\n" . $T[3] . ': ' . $email . "\n" . $T[4] . ': Tunti ' . $plan . "\n"
    . ($order !== '' ? $T[5] . ': ' . $order . "\n" : '') . $T[6] . ': ' . $at . "\n" . $T[7] . ': ' . $ref . "\n\n" . $T[8]
    . "\n\nVOLTALUNA · https://tunti.eu/termini.html · " . $OWNER . "\n";
$file = "$dir/$ref.txt";
if (@file_put_contents($file, $text, LOCK_EX) === false) out(['ok' => false, 'error' => 'storage'], 500);
@chmod($file, 0600);

// the domain does not send mail of its own (SPF "-all"): the server's own sender is used, answers come to us
function send($to, $subject, $body, $reply) {
    if (!function_exists('mail')) return false;
    return @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", ['Reply-To: ' . $reply, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit', 'Auto-Submitted: auto-generated']));
}
$ownerSubject = 'RECESSO ' . $ref . ' · Tunti ' . $plan; $subject = $T[0] . ' ' . $ref;
// first from auth.tunti.eu, which may send mail (Supabase function recesso-mail); if it does not answer, from the server itself
function service($dir, $ref, $mails) {
    // at most 15 withdrawals a day (30 e-mails) go this way, for everybody together: beyond that the server's own sender is used
    if (!function_exists('curl_init') || within($dir, 'service', 'all', 15) !== true) return null;
    $token = bin2hex(random_bytes(24)); $f = "$dir/t-$ref.json";
    if (@file_put_contents($f, json_encode(['key' => hash('sha256', $token), 'until' => time() + 120, 'mails' => $mails], JSON_UNESCAPED_UNICODE), LOCK_EX) === false) return null;
    @chmod($f, 0600);
    $c = curl_init(getenv('TUNTI_POSTA') ?: 'https://tmrzoyhoqdvtpirbralg.supabase.co/functions/v1/recesso-mail');
    curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 25, CURLOPT_HTTPHEADER => ['Content-Type: application/json'], CURLOPT_POSTFIELDS => json_encode(['ref' => $ref, 'token' => $token])]);
    $r = json_decode((string)curl_exec($c), true); curl_close($c); @unlink($f);
    return is_array($r) && is_array($r['sent'] ?? null) ? $r['sent'] : null;
}
$sent = service($dir, $ref, [['to' => $email, 'subject' => $subject, 'text' => $text, 'reply' => $OWNER], ['to' => $OWNER, 'subject' => $ownerSubject, 'text' => $text, 'reply' => $email]]);
$you = ($sent[0] ?? false) === true || send($email, $subject, $text, $OWNER);
$us = ($sent[1] ?? false) === true || send($OWNER, $ownerSubject, $text, $email);
out(['ok' => true, 'ref' => $ref, 'at' => $at, 'text' => $text, 'mailed' => $you, 'told' => $us]);
