<?php
require_once 'cors.php';
session_start();

require_once 'db_connection.php';
header("Content-Type: application/json");

$email = $_POST['email'] ?? null;
$password = $_POST['password'] ?? null;

if (!$email || !$password) {
    echo json_encode([
        'success' => false,
        'message' => 'Faltan campos'
    ]);
    exit;
}

$sql = "SELECT * FROM users WHERE email = :email";
$stmt = $pdo->prepare($sql);
$stmt->execute([':email' => $email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user && password_verify($password, $user['password'])) {
    session_regenerate_id(true);

    $_SESSION['user'] = [
        'id' => $user['id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'rol' => $user['role']
    ];

    echo json_encode([
        'success' => true,
        'message' => 'Login exitoso',
        'user' => $_SESSION['user']
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Credenciales incorrectas'
    ]);
}
