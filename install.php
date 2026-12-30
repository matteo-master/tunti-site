<?php
// Tunti - https://tunti.eu/install : one command on any hardware.
//   Mac, Linux, Raspberry Pi, Android (Termux):  curl -fsSL https://tunti.eu/install | sh
//   Windows (PowerShell):                        irm https://tunti.eu/install | iex
// The site sees who is asking and answers with the right installer; the installer describes the machine (system, processor,
// memory, model) and ?plan=1 answers which Tunti fits it and where it is, with the fingerprints to check it.
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Vary: User-Agent');
$V = json_decode((string)@file_get_contents(__DIR__ . '/installatori/versioni.json'), true) ?: [];
$ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');

if (isset($_GET['plan'])) {
    $g = fn($k) => strtolower(substr(preg_replace('/[^\w .()+-]/', '', (string)($_GET[$k] ?? '')), 0, 80));
    $os = $g('os'); $arch = $g('arch'); $ram = (int)$g('ram'); $libc = $g('libc'); $model = $g('model'); $old = $g('old') === '1';
    header('Content-Type: text/plain; charset=utf-8');
    $line = function ($a) { foreach ($a as $k => $v) echo $k . '=' . str_replace(["\r", "\n"], ' ', (string)$v) . "\n"; exit; };
    if (empty($V['universal']['url'])) $line(['profile' => 'none', 'reason' => 'not_ready']);
    $A = ['x86_64' => 'x64', 'amd64' => 'x64', 'aarch64' => 'arm64', 'arm64' => 'arm64', 'armv7l' => 'armv7l', 'armv8l' => 'armv7l', 'armv6l' => 'armv6l', 'ppc64le' => 'ppc64le', 's390x' => 's390x', 'riscv64' => 'riscv64', 'loongarch64' => 'loong64'][$arch] ?? '';
    // too small for a whole Tunti: it becomes a Tunti Face, the screen of a Tunti that runs somewhere else at home
    if ($ram > 0 && $ram < 700) $line(['profile' => 'face', 'reason' => 'ram']);
    if ($os === 'android') $line(['profile' => 'pc', 'version' => $V['universal']['version'], 'url' => $V['universal']['url'], 'sha256' => $V['universal']['sha256'], 'node' => 'pkg']);
    $key = $os === 'darwin' ? "darwin-$A" : ($os === 'linux' ? "linux-$A" . ($libc === 'musl' ? '-musl' : ($old && $A === 'x64' ? '-glibc-217' : '')) : '');
    $n = $V['node']['files'][$key] ?? null;
    if ($A === '' || !$n) $line(['profile' => 'face', 'reason' => 'cpu']);
    $brain = $os === 'linux' && $A === 'arm64' && $libc !== 'musl' && preg_match('/raspberry pi (4|5|compute module (4|5))/', $model) && ($ram === 0 || $ram >= 3500) && !empty($V['raspberry']['url']);
    $p = ['profile' => 'pc', 'version' => $V['universal']['version'], 'url' => $V['universal']['url'], 'sha256' => $V['universal']['sha256'],
          'node' => $n['url'], 'node_sha256' => $n['sha256'], 'node_version' => $V['node']['version']];
    if ($brain) $p += ['brain_url' => $V['raspberry']['url'], 'brain_sha256' => $V['raspberry']['sha256'], 'brain_version' => $V['raspberry']['version']];
    $line($p);
}

$want = (string)($_GET['os'] ?? '');
if ($want === '') $want = preg_match('/powershell/i', $ua) ? 'windows' : (preg_match('/^(curl|wget|fetch|libfetch|busybox|httpie|aria2)/i', $ua) || $ua === '' ? 'unix' : 'page');
if ($want === 'windows' || $want === 'unix') {
    header('Content-Type: text/plain; charset=utf-8');
    readfile(__DIR__ . '/installatori/' . $want . '.txt');
    exit;
}
header('Location: /installa', true, 302);
