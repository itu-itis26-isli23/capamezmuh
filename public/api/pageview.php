<?php
require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Yalnızca POST istekleri kabul edilir.', 405);
}

$input = get_json_input();
$path = trim((string)($input['path'] ?? ''));

// Validate path
if (empty($path) || strlen($path) > 200 || !preg_match('#^/[a-zA-Z0-9/_-]*$#', $path)) {
    json_response(['ok' => false]);
}

// Don't track admin paths
if (str_starts_with($path, '/admin')) {
    json_response(['ok' => true]);
}

try {
    $db = get_db();
    $stmt = $db->prepare('INSERT INTO page_views (path, viewed_at) VALUES (?, NOW())');
    $stmt->execute([$path]);
    json_response(['ok' => true]);
} catch (Exception $e) {
    // Analytics failure should never break user experience
    json_response(['ok' => true]);
}
