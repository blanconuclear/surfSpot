<?php
require_once 'cors.php';
session_start();
session_unset(); // Elimina todas las variables de sesión
session_destroy();

echo json_encode(["message" => "Sesión cerrada"]);
