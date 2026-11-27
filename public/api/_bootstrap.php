<?php
/**
 * Core bootstrap for Capa Mezun Mühendisler API
 */

// Error handling: hide errors from output, send JSON
error_reporting(E_ALL);
ini_set('display_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// CORS headers (for local development or specific domain)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!empty($origin)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

const CONSENT_VERSION = '2026-09-27';
const NEWS_PAGE_SIZE = 6;

function get_config(): array {
    static $config = null;
    if ($config !== null) return $config;

    $configFile = __DIR__ . '/config.php';
    if (file_exists($configFile)) {
        $config = require $configFile;
    } else {
        $sampleFile = __DIR__ . '/config.sample.php';
        $config = file_exists($sampleFile) ? require $sampleFile : [];
    }

    // Allow overriding from environment variables if present
    if (getenv('DB_HOST')) $config['db_host'] = getenv('DB_HOST');
    if (getenv('DB_NAME')) $config['db_name'] = getenv('DB_NAME');
    if (getenv('DB_USER')) $config['db_user'] = getenv('DB_USER');
    if (getenv('DB_PASS')) $config['db_pass'] = getenv('DB_PASS');
    if (getenv('ADMIN_PASSWORD')) $config['admin_password'] = getenv('ADMIN_PASSWORD');

    return $config;
}

function get_db(): PDO {
    static $pdo = null;
    if ($pdo !== null) return $pdo;

    $cfg = get_config();
    $host = $cfg['db_host'] ?? 'localhost';
    $name = $cfg['db_name'] ?? 'capamezm_db';
    $user = $cfg['db_user'] ?? 'capamezm_user';
    $pass = $cfg['db_pass'] ?? '';
    $port = $cfg['db_port'] ?? 3306;

    $dsn = "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4";

    try {
        $pdo = new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
        ]);
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            'ok' => false,
            'error' => 'Veritabanı hatası: ' . $e->getMessage(),
            'debug_user' => $user,
            'debug_db' => $name,
            'debug_host' => $host
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
}

function get_json_input(): array {
    $raw = file_get_contents('php://input');
    if (empty($raw)) return [];
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function json_response(mixed $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function json_error(string $message, int $code = 400): void {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function check_admin_password(string $password): void {
    $cfg = get_config();
    $expected = $cfg['admin_password'] ?? '';
    if (empty($expected) || !hash_equals((string)$expected, $password)) {
        json_error('Şifre hatalı', 401);
    }
}

function generate_uuid(): string {
    $data = random_bytes(16);
    $data[6] = chr(ord($data[6]) & 0x0f | 0x40); // set version to 0100
    $data[8] = chr(ord($data[8]) & 0x3f | 0x80); // set bits 6-7 to 10
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}
