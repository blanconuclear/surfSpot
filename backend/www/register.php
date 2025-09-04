<?php
require_once 'cors.php';
require_once 'db_connection.php';

header("Content-Type: application/json");

$name = $_POST['name'];
$email = $_POST['email'];
$passwordRaw = $_POST['password'];

// Validar contraseña: mínimo 8 caracteres, al menos una letra y un número
if (strlen($passwordRaw) < 8 || !preg_match('/[A-Za-z]/', $passwordRaw) || !preg_match('/\d/', $passwordRaw)) {
    echo json_encode([
        "success" => false,
        "message" => "La contraseña debe tener al menos 8 caracteres, incluir letras y números."
    ]);
    exit;
}

$password = password_hash($passwordRaw, PASSWORD_DEFAULT);

$sql = "INSERT INTO users( name,email, password) 
       VALUES (:name, :email, :password)";

$stmt = $pdo->prepare($sql);
$stmt->execute([
    ':name' => $name,
    ':email' => $email,
    ':password' => $password
]);

echo json_encode([
    "success" => true,
    "message" => "Usuario registrado exitosamente."
]);
