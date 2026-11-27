<?php
require_once __DIR__ . '/_bootstrap.php';

header('Content-Type: text/markdown; charset=utf-8');
header('Cache-Control: public, max-age=600');

$db = get_db();

try {
    $stmt = $db->query('
        SELECT title, excerpt, target_url, published_at
        FROM news
        WHERE is_published = 1
        ORDER BY published_at DESC
        LIMIT 200
    ');
    $rows = $stmt->fetchAll();

    echo "# Topluluktan Haberler — Çapa Mezunu Mühendisler Topluluğu\n\n";

    if (empty($rows)) {
        echo "Henüz yayınlanmış haber yok.\n";
    } else {
        foreach ($rows as $n) {
            $date = date('Y-m-d', strtotime($n['published_at']));
            echo "## " . $n['title'] . "\n";
            echo "Tarih: " . $date . "\n\n";
            echo $n['excerpt'] . "\n\n";
            echo "Kaynak: " . $n['target_url'] . "\n\n";
            echo "---\n\n";
        }
    }
} catch (Exception $e) {
    echo "Haberler şu anda alınamadı.\n";
}
