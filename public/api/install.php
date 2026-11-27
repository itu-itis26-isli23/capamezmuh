<?php
/**
 * Veritabanı tablolarını oluşturan kurulum scripti.
 * cPanel'e yükledikten sonra tarayıcıda bir kez:
 * https://alanadiniz.com/api/install.php
 * adresine giderek çalıştırabilirsiniz.
 */

header('Content-Type: text/html; charset=utf-8');

require_once __DIR__ . '/_bootstrap.php';

try {
    $db = get_db();

    // 1. members tablosu
    $db->exec("
        CREATE TABLE IF NOT EXISTS members (
            id CHAR(36) NOT NULL PRIMARY KEY,
            full_name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL,
            phone VARCHAR(30) NOT NULL,
            profession VARCHAR(130) NOT NULL,
            class_name VARCHAR(100) NULL,
            age INT NOT NULL,
            graduation_year INT NOT NULL,
            privacy_accepted TINYINT(1) NOT NULL DEFAULT 1,
            consent_at DATETIME NULL,
            consent_version VARCHAR(50) NULL,
            created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE KEY uq_members_email (email)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    // 2. news tablosu
    $db->exec("
        CREATE TABLE IF NOT EXISTS news (
            id CHAR(36) NOT NULL PRIMARY KEY,
            title VARCHAR(160) NOT NULL,
            excerpt VARCHAR(500) NOT NULL,
            image_url VARCHAR(255) NULL,
            target_url VARCHAR(2000) NOT NULL,
            link_type ENUM('website', 'instagram') NOT NULL DEFAULT 'website',
            published_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            is_published TINYINT(1) NOT NULL DEFAULT 0,
            sort_order INT NOT NULL DEFAULT 0,
            created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_news_order (is_published, sort_order, published_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    // 3. page_views tablosu
    $db->exec("
        CREATE TABLE IF NOT EXISTS page_views (
            id BIGINT AUTO_INCREMENT PRIMARY KEY,
            path VARCHAR(200) NOT NULL,
            viewed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_viewed_at (viewed_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");

    // uploads klasörü kontrolü
    $uploadDir = __DIR__ . '/../uploads';
    if (!is_dir($uploadDir)) {
        @mkdir($uploadDir, 0755, true);
    }

    echo "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Kurulum Başarılı</title>";
    echo "<style>body{font-family:sans-serif;max-width:600px;margin:50px auto;padding:20px;background:#f9f9f9;color:#333;line-height:1.6;}";
    echo ".box{background:#fff;border:2px solid #22c55e;padding:25px;border-radius:8px;}";
    echo "h1{color:#15803d;margin-top:0;}</style></head><body>";
    echo "<div class='box'>";
    echo "<h1>✓ Veritabanı Kurulumu Başarılı!</h1>";
    echo "<p>Aşağıdaki tablolar başarıyla oluşturuldu / kontrol edildi:</p>";
    echo "<ul>";
    echo "<li><strong>members:</strong> Üye kayıtları ve KVKK rıza kayıtları</li>";
    echo "<li><strong>news:</strong> Topluluk haberleri</li>";
    echo "<li><strong>page_views:</strong> Site ziyaret istatistikleri</li>";
    echo "<li><strong>uploads:</strong> Görsel yükleme dizini</li>";
    echo "</ul>";
    echo "<p>Siteniz ve yönetim paneliniz artık kullanıma hazır!</p>";
    echo "<p><a href='/admin' style='display:inline-block;padding:10px 20px;background:#1e293b;color:#fff;text-decoration:none;border-radius:4px;'>Yönetim Paneline Git &rarr;</a></p>";
    echo "</div></body></html>";

} catch (Exception $e) {
    http_response_code(500);
    echo "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Kurulum Hatası</title></head><body style='font-family:sans-serif;max-width:600px;margin:50px auto;padding:20px;'>";
    echo "<div style='background:#fee2e2;border:2px solid #ef4444;padding:20px;border-radius:8px;color:#991b1b;'>";
    echo "<h2>Hata Oluştu</h2>";
    echo "<p>" . htmlspecialchars($e->getMessage()) . "</p>";
    echo "<p>Lütfen <code>public/api/config.php</code> dosyasındaki veritabanı kullanıcı adı ve şifrenizi kontrol edin.</p>";
    echo "</div></body></html>";
}
