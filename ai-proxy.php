<?php
// Server-side proxy for the free AIs used by ai.html (no key, no login).
// Text: Kilo Auto Free -> LLM7 gpt-oss -> Pollinations. Photos: Kilo with a free vision model -> Pollinations.
// A server-to-server call avoids the browsers' CORS and anti-bot blocks; the next service is tried silently on any error.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
// Only Tunti's own page may use this proxy: another website calling it from a visitor's browser is refused
// (before, "Access-Control-Allow-Origin: *" let any site spend the free AI quotas through it).
$ALLOWED = ['https://tunti.eu'];
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if ($origin !== '' && !in_array($origin, $ALLOWED, true)) { http_response_code(403); echo json_encode(['error' => 'origin not allowed']); exit; }
if ($origin !== '') { header('Access-Control-Allow-Origin: ' . $origin); header('Vary: Origin'); }
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error' => 'method not allowed']); exit; }
if (!function_exists('curl_init')) { http_response_code(500); echo json_encode(['error' => 'curl not available on this host']); exit; }

$raw = file_get_contents('php://input');
if (strlen($raw) > 6000000) { http_response_code(413); echo json_encode(['error' => 'too large']); exit; }
$input = json_decode($raw, true);
$messages = $input['messages'] ?? null;
if (!is_array($messages) || count($messages) === 0) { http_response_code(400); echo json_encode(['error' => 'missing messages']); exit; }
if (count($messages) > 24) { $messages = array_merge([$messages[0]], array_slice($messages, -23)); }

// does the request carry a picture?
$hasImage = false;
foreach ($messages as $m) {
    if (isset($m['content']) && is_array($m['content'])) {
        foreach ($m['content'] as $part) { if (($part['type'] ?? '') === 'image_url') { $hasImage = true; break 2; } }
    }
}

// blind services get the text only (pictures replaced by a note), so they never fail on an image part
function textOnly($messages) {
    $out = [];
    foreach ($messages as $m) {
        if (isset($m['content']) && is_array($m['content'])) {
            $t = '';
            foreach ($m['content'] as $part) {
                if (($part['type'] ?? '') === 'text') $t .= $part['text'];
                elseif (($part['type'] ?? '') === 'image_url') $t .= "\n[foto allegata: questo servizio non vede le immagini]";
            }
            $m['content'] = $t;
        }
        $out[] = $m;
    }
    return $out;
}

$chain = $hasImage
    ? [
        ['url' => 'https://api.kilo.ai/api/openrouter/chat/completions', 'model' => 'nvidia/nemotron-3.5-super-vl:free', 'vision' => true],
        ['url' => 'https://text.pollinations.ai/openai', 'model' => 'openai', 'vision' => false],
      ]
    : [
        ['url' => 'https://api.kilo.ai/api/openrouter/chat/completions', 'model' => 'kilo-auto/free', 'vision' => false],
        ['url' => 'https://api.llm7.io/v1/chat/completions', 'model' => 'gpt-oss:20b', 'vision' => false],
        ['url' => 'https://text.pollinations.ai/openai', 'model' => 'openai', 'vision' => false],
      ];

$started = time();
$last = ['code' => 502, 'body' => json_encode(['error' => 'no AI service answered'])];
foreach ($chain as $svc) {
    $left = 55 - (time() - $started);   // the free host stops a script after about a minute
    if ($left < 8) break;
    $msgs = $svc['vision'] ? $messages : textOnly($messages);
    $payload = json_encode(['model' => $svc['model'], 'messages' => $msgs, 'max_tokens' => 1500]);
    $ch = curl_init($svc['url']);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 8,
        CURLOPT_TIMEOUT => min(40, $left),
        CURLOPT_SSL_VERIFYPEER => true,
    ]);
    $resp = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($resp !== false && $code >= 200 && $code < 300) {
        $j = json_decode($resp, true);
        $text = trim($j['choices'][0]['message']['content'] ?? '');
        if ($text !== '') { http_response_code(200); echo $resp; exit; }
    }
    $last = ['code' => $code ?: 502, 'body' => $resp ?: json_encode(['error' => 'upstream unreachable'])];
}
http_response_code(502);
echo json_encode(['error' => 'no AI service answered', 'last' => $last['code']]);
