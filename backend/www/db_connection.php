<?php

$host = 'dbXdebug';
$dbname = 'surfSpot';
$username = 'root';
$password = 'root';


try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);

    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    //echo "conexion ok";
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}
