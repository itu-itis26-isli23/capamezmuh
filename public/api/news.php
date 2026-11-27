<?php
require_once __DIR__ . '/_bootstrap.php';

$offset = max(0, (int)($_GET['offset'] ?? 0));
$limit = NEWS_PAGE_SIZE + 1;

$db = get_db();

try {
    $stmt = $db->prepare('
        SELECT id, title, excerpt, image_url, target_url, link_type, published_at, sort_order
        FROM news
        WHERE is_published = 1
        ORDER BY sort_order ASC, published_at DESC
        LIMIT ? OFFSET ?
    ');
    $stmt->bindValue(1, $limit, PDO::PARAM_INT);
    $stmt->bindValue(2, $offset, PDO::PARAM_INT);
    $stmt->execute();
    $rows = $stmt->fetchAll();

    $hasMore = count($rows) > NEWS_PAGE_SIZE;
    $items = array_slice($rows, 0, NEWS_PAGE_SIZE);

    // Format dates to ISO 8601
    foreach ($items as &$item) {
        $item['sort_order'] = (int)$item['sort_order'];
        if (!empty($item['published_at'])) {
            $item['published_at'] = (new DateTime($item['published_at']))->format('c');
        }
    }
    unset($item);

    json_response([
        'items' => $items,
        'hasMore' => $hasMore,
    ]);
} catch (PDOException $e) {
    error_log('News fetch failed: ' . $e->getMessage());
    json_error('Haberler alınamadı', 500);
}
