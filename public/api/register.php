<?php
require_once __DIR__ . '/_bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_error('Yalnızca POST istekleri kabul edilir.', 405);
}

$input = get_json_input();

$fullName = trim((string)($input['full_name'] ?? ''));
$email = strtolower(trim((string)($input['email'] ?? '')));
$phone = trim((string)($input['phone'] ?? ''));
$profession = trim((string)($input['profession'] ?? ''));
$className = isset($input['class_name']) ? trim((string)$input['class_name']) : null;
$age = filter_var($input['age'] ?? null, FILTER_VALIDATE_INT);
$graduationYear = filter_var($input['graduation_year'] ?? null, FILTER_VALIDATE_INT);
$privacyAccepted = !empty($input['privacy_accepted']);

// Validation
if (mb_strlen($fullName) < 2 || mb_strlen($fullName) > 100) {
    json_error('Ad Soyad 2–100 karakter olmalıdır.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 255) {
    json_error('Geçerli bir e-posta adresi girin.');
}

$digitsOnly = preg_replace('/\D/', '', $phone);
if (strlen($digitsOnly) < 10 || strlen($digitsOnly) > 15) {
    json_error('Geçerli bir telefon numarası girin (ör. 0532 123 45 67).');
}

if (mb_strlen($profession) < 2 || mb_strlen($profession) > 130) {
    json_error('Meslek veya sınıfınızı yazın (2–130 karakter).');
}

if ($age === false || $age < 10 || $age > 120) {
    json_error('Yaşınızı 10 ile 120 arasında bir tam sayı olarak girin.');
}

if ($graduationYear === false || $graduationYear < 1923 || $graduationYear > 2050) {
    json_error('Mezuniyet yılını 4 haneli girin (1923–2050).');
}

if (!$privacyAccepted) {
    json_error('Devam etmek için aydınlatma metnini onaylamanız gerekir.');
}

$db = get_db();

// Check if email already registered
$checkStmt = $db->prepare('SELECT id FROM members WHERE email = ? LIMIT 1');
$checkStmt->execute([$email]);
if ($checkStmt->fetch()) {
    json_response(['ok' => false, 'error' => 'Bu e-posta ile daha önce kayıt olunmuş.']);
}

$id = generate_uuid();
$consentAt = date('Y-m-d H:i:s');
$consentVersion = CONSENT_VERSION;

try {
    $insertStmt = $db->prepare('
        INSERT INTO members (
            id, full_name, email, phone, profession, class_name, age, graduation_year,
            privacy_accepted, consent_at, consent_version, created_at
        ) VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?
        )
    ');

    $insertStmt->execute([
        $id,
        $fullName,
        $email,
        $phone,
        $profession,
        $className ?: null,
        $age,
        $graduationYear,
        $consentAt,
        $consentVersion,
        $consentAt
    ]);

    json_response(['ok' => true]);
} catch (PDOException $e) {
    // 1062 is MySQL duplicate entry error code
    if ($e->errorInfo[1] === 1062) {
        json_response(['ok' => false, 'error' => 'Bu e-posta ile daha önce kayıt olunmuş.']);
    }
    error_log('Insert member failed: ' . $e->getMessage());
    json_response(['ok' => false, 'error' => 'Kaydınız şu anda alınamadı. Bağlantınızı kontrol edip tekrar deneyin.']);
}
