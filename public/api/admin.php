<?php
require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Yalnızca POST istekleri kabul edilir.', 405);
}

$input = get_json_input();
$password = (string)($input['password'] ?? '');
check_admin_password($password);

$action = (string)($input['action'] ?? '');
$db = get_db();

switch ($action) {
    case 'members':
        try {
            $stmt = $db->query('
                SELECT id, full_name, email, phone, profession, class_name, age, graduation_year,
                       privacy_accepted, consent_at, consent_version, created_at
                FROM members
                ORDER BY created_at ASC
            ');
            $rows = $stmt->fetchAll();
            foreach ($rows as &$r) {
                $r['age'] = (int)$r['age'];
                $r['graduation_year'] = (int)$r['graduation_year'];
                $r['privacy_accepted'] = (bool)$r['privacy_accepted'];
                if (!empty($r['consent_at'])) $r['consent_at'] = (new DateTime($r['consent_at']))->format('c');
                if (!empty($r['created_at'])) $r['created_at'] = (new DateTime($r['created_at']))->format('c');
            }
            unset($r);
            json_response($rows);
        } catch (PDOException $e) {
            json_error('Liste alınamadı: ' . $e->getMessage(), 500);
        }
        break;

    case 'deleteMember':
        $id = trim((string)($input['id'] ?? ''));
        if (empty($id)) json_error('Geçersiz üye ID');
        try {
            $stmt = $db->prepare('DELETE FROM members WHERE id = ?');
            $stmt->execute([$id]);
            json_response(['ok' => true]);
        } catch (PDOException $e) {
            json_error('Üye silinemedi: ' . $e->getMessage(), 500);
        }
        break;

    case 'news':
        try {
            $stmt = $db->query('
                SELECT id, title, excerpt, image_url, target_url, link_type, published_at,
                       is_published, sort_order, created_at, updated_at
                FROM news
                ORDER BY sort_order ASC, published_at DESC
            ');
            $rows = $stmt->fetchAll();
            foreach ($rows as &$r) {
                $r['sort_order'] = (int)$r['sort_order'];
                $r['is_published'] = (bool)$r['is_published'];
                if (!empty($r['published_at'])) $r['published_at'] = (new DateTime($r['published_at']))->format('c');
                if (!empty($r['created_at'])) $r['created_at'] = (new DateTime($r['created_at']))->format('c');
                if (!empty($r['updated_at'])) $r['updated_at'] = (new DateTime($r['updated_at']))->format('c');
            }
            unset($r);
            json_response($rows);
        } catch (PDOException $e) {
            json_error('Haberler alınamadı: ' . $e->getMessage(), 500);
        }
        break;

    case 'saveNews':
        $news = $input['news'] ?? [];
        if (!is_array($news)) json_error('Geçersiz haber verisi');

        $newsId = !empty($news['id']) ? trim((string)$news['id']) : null;
        $title = trim((string)($news['title'] ?? ''));
        $excerpt = trim((string)($news['excerpt'] ?? ''));
        $targetUrl = trim((string)($news['target_url'] ?? ''));
        $linkType = in_array($news['link_type'] ?? '', ['website', 'instagram'], true) ? $news['link_type'] : 'website';
        $publishedAt = !empty($news['published_at']) ? date('Y-m-d H:i:s', strtotime($news['published_at'])) : date('Y-m-d H:i:s');
        $isPublished = !empty($news['is_published']) ? 1 : 0;
        $sortOrder = (int)($news['sort_order'] ?? 0);
        $imageUrl = !empty($news['existing_image_url']) ? $news['existing_image_url'] : null;

        if (mb_strlen($title) < 2 || mb_strlen($title) > 160) json_error('Başlık 2–160 karakter olmalıdır');
        if (mb_strlen($excerpt) < 2 || mb_strlen($excerpt) > 500) json_error('Kısa açıklama 2–500 karakter olmalıdır');
        if (empty($targetUrl)) json_error('Haber bağlantısı zorunludur');

        // Handle base64 image upload
        if (!empty($news['image_base64']) && !empty($news['image_type'])) {
            $imageType = $news['image_type'];
            $extension = match ($imageType) {
                'image/jpeg' => 'jpg',
                'image/png' => 'png',
                'image/webp' => 'webp',
                default => null,
            };

            if (!$extension) {
                json_error('Geçersiz görsel türü (yalnızca JPG, PNG veya WebP)');
            }

            $binary = base64_decode((string)$news['image_base64']);
            if ($binary === false || strlen($binary) > 10_000_000) {
                json_error('Görsel işlenemedi veya çok büyük');
            }

            $uploadDir = __DIR__ . '/../uploads';
            if (!is_dir($uploadDir)) @mkdir($uploadDir, 0755, true);

            $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '-', $news['image_name'] ?? 'haber');
            $fileName = generate_uuid() . '-' . substr($safeName, 0, 30) . '.' . $extension;
            $filePath = $uploadDir . '/' . $fileName;

            if (file_put_contents($filePath, $binary) === false) {
                json_error('Görsel sunucuya kaydedilemedi');
            }

            // Remove old uploaded file if updating
            if (!empty($imageUrl) && str_starts_with($imageUrl, '/uploads/')) {
                $oldFile = __DIR__ . '/..' . $imageUrl;
                if (file_exists($oldFile)) @unlink($oldFile);
            }

            $imageUrl = '/uploads/' . $fileName;
        }

        try {
            if ($newsId) {
                $stmt = $db->prepare('
                    UPDATE news SET
                        title = ?, excerpt = ?, image_url = ?, target_url = ?,
                        link_type = ?, published_at = ?, is_published = ?, sort_order = ?,
                        updated_at = NOW()
                    WHERE id = ?
                ');
                $stmt->execute([
                    $title, $excerpt, $imageUrl, $targetUrl,
                    $linkType, $publishedAt, $isPublished, $sortOrder,
                    $newsId
                ]);
            } else {
                $newId = generate_uuid();
                $stmt = $db->prepare('
                    INSERT INTO news (
                        id, title, excerpt, image_url, target_url, link_type,
                        published_at, is_published, sort_order, created_at, updated_at
                    ) VALUES (
                        ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW()
                    )
                ');
                $stmt->execute([
                    $newId, $title, $excerpt, $imageUrl, $targetUrl, $linkType,
                    $publishedAt, $isPublished, $sortOrder
                ]);
            }
            json_response(['ok' => true]);
        } catch (PDOException $e) {
            json_error('Haber kaydedilemedi: ' . $e->getMessage(), 500);
        }
        break;

    case 'deleteNews':
        $id = trim((string)($input['id'] ?? ''));
        if (empty($id)) json_error('Geçersiz haber ID');

        try {
            // Find existing image to delete from disk
            $sel = $db->prepare('SELECT image_url FROM news WHERE id = ?');
            $sel->execute([$id]);
            $row = $sel->fetch();
            if ($row && !empty($row['image_url']) && str_starts_with($row['image_url'], '/uploads/')) {
                $file = __DIR__ . '/..' . $row['image_url'];
                if (file_exists($file)) @unlink($file);
            }

            $del = $db->prepare('DELETE FROM news WHERE id = ?');
            $del->execute([$id]);
            json_response(['ok' => true]);
        } catch (PDOException $e) {
            json_error('Haber silinemedi: ' . $e->getMessage(), 500);
        }
        break;

    case 'stats':
        try {
            // Last 90 days stats
            $stmt = $db->query('
                SELECT DATE(viewed_at) as view_date, COUNT(*) as cnt
                FROM page_views
                WHERE viewed_at >= DATE_SUB(CURDATE(), INTERVAL 89 DAY)
                GROUP BY DATE(viewed_at)
            ');
            $viewMap = [];
            while ($row = $stmt->fetch()) {
                $viewMap[$row['view_date']] = (int)$row['cnt'];
            }

            // Fill all 90 days so chart has unbroken timeline
            $daily = [];
            $total = 0;
            $start = new DateTime('-89 days');
            $end = new DateTime('today');

            while ($start <= $end) {
                $key = $start->format('Y-m-d');
                $count = $viewMap[$key] ?? 0;
                $daily[] = [
                    'date' => $key,
                    'views' => $count,
                ];
                $total += $count;
                $start->modify('+1 day');
            }

            json_response([
                'daily' => $daily,
                'total' => $total,
            ]);
        } catch (PDOException $e) {
            json_error('Ziyaret verileri alınamadı: ' . $e->getMessage(), 500);
        }
        break;

    default:
        json_error('Geçersiz işlem', 400);
}
