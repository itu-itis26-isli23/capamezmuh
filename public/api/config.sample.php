<?php
/**
 * Çapa Mezunu Mühendisler Topluluğu - Veritabanı ve Yönetici Yapılandırması
 * 
 * Bu dosyayı "config.php" olarak kopyalayın ve cPanel'den açtığınız MySQL
 * veritabanı bilgilerinizi ve belirlediğiniz yönetici şifresini yazın.
 */

return [
    // Veritabanı Bilgileri (cPanel MySQL Veritabanları kısmından oluşturulan)
    'db_host' => 'localhost',
    'db_name' => 'capamezm_db',
    'db_user' => 'capamezm_user',
    'db_pass' => 'GUCLU_BIR_SIFRE_BURAYA',
    'db_port' => 3306,

    // Yönetici Şifresi (Admin paneline girişte kullanılan şifre)
    'admin_password' => 'CapaAdmin2026!',

    // CORS & Güvenlik (Boş bırakırsanız sadece aynı alan adı kabul edilir)
    'allowed_origin' => 'https://capamezunmuhendisler.com.tr',
];
