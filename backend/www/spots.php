<?php
require_once 'cors.php';
session_start();
require_once 'db_connection.php';

$action = $_GET['action'] ?? null;
$region = $_GET['region'] ?? null;
$idSpot = $_GET['id'] ?? null;


header("Content-Type: application/json");

// Acción: listar todos los spots
if ($action === 'list') {
    $sql = "SELECT * FROM spots";
    $stmt = $pdo->query($sql);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
}

// Acción: spots favoritos del usuario logueado
if ($action === 'favoriteSpot') {
    $user_id = $_SESSION['user']['id'] ?? null;

    if (!$user_id) {
        echo json_encode([
            'success' => false,
            'message' => 'Usuario no autenticado.'
        ]);
        exit;
    }

    $sql = "
        SELECT spots.*, spots.fotos AS ruta
        FROM favorites
        JOIN spots ON favorites.spot_id = spots.id
        WHERE favorites.user_id = :id
        LIMIT 0, 25
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute(['id' => $user_id]);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
}

//Listar por comunidad
if ($action === 'search-by-region' && $region) {
    $sql = "SELECT * FROM spots WHERE region =:region";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':region' => $region]);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
}

//Listar comunidades
if ($action === 'list-regions') {
    $sql = "SELECT DISTINCT region FROM spots ORDER BY region ASC";
    $stmt = $pdo->query($sql);
    $result = $stmt->fetchAll(PDO::FETCH_COLUMN);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
}

//Listar los 5 spots más votados
if ($action === 'top-spots') {
    $sql = "SELECT 
            s.id,
            s.name,
            s.description,
            s.fotos AS ruta,
            COUNT(c.id) + 1 AS total_votos,
            ROUND(AVG(rating), 2) AS average_rating
        FROM (
            SELECT id, name, description, creator_rating, fotos FROM spots
        ) s
        LEFT JOIN comments c ON c.spot_id = s.id
        GROUP BY s.id
        ORDER BY average_rating DESC
        LIMIT 5";

    $stmt = $pdo->query($sql);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
    exit;
}

//Spot detalle por id del spot.
if ($action === 'detail') {
    $sql = "SELECT * FROM spots WHERE id =:id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $idSpot]);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
}

// Acción: eliminar un favorito del usuario logueado
if ($action === 'delete-favorite' && $idSpot) {
    $user_id = $_SESSION['user']['id'] ?? null;

    if (!$user_id) {
        echo json_encode([
            'success' => false,
            'message' => 'Usuario no autenticado.'
        ]);
        exit;
    }

    $sql = "DELETE FROM favorites WHERE user_id = :user_id AND spot_id = :spot_id";
    $stmt = $pdo->prepare($sql);
    $success = $stmt->execute([
        ':user_id' => $user_id,
        ':spot_id' => $idSpot
    ]);

    echo json_encode([
        'success' => $success,
        'message' => $success ? 'Favorito eliminado correctamente.' : 'Error al eliminar favorito.'
    ]);
}

// Acción: agregar un favorito del usuario logueado
if ($action === 'add-favorite' && $idSpot) {
    $user_id = $_SESSION['user']['id'] ?? null;

    if (!$user_id) {
        echo json_encode([
            'success' => false,
            'message' => 'Usuario no autenticado.'
        ]);
        exit;
    }

    // Evita duplicados
    $checkSql = "SELECT * FROM favorites WHERE user_id = :user_id AND spot_id = :spot_id";
    $checkStmt = $pdo->prepare($checkSql);
    $checkStmt->execute([
        ':user_id' => $user_id,
        ':spot_id' => $idSpot
    ]);

    if ($checkStmt->fetch()) {
        echo json_encode([
            'success' => false,
            'message' => 'Este spot ya está marcado como favorito.'
        ]);
        exit;
    }

    $sql = "INSERT INTO favorites (user_id, spot_id) VALUES (:user_id, :spot_id)";
    $stmt = $pdo->prepare($sql);
    $success = $stmt->execute([
        ':user_id' => $user_id,
        ':spot_id' => $idSpot
    ]);

    echo json_encode([
        'success' => $success,
        'message' => $success ? 'Favorito añadido correctamente.' : 'Error al añadir favorito.'
    ]);
}

// Media combinada del creador + comentarios
if ($action === 'average-rating' && $idSpot) {
    $sql = "
        SELECT AVG(rating) AS average_rating FROM (
            SELECT creator_rating AS rating FROM spots WHERE id = :id
            UNION ALL
            SELECT rating FROM comments WHERE spot_id = :id
        ) AS all_ratings
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $idSpot]);
    $average = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'average_rating' => round($average['average_rating'], 2)
    ]);
    exit;
}

//Crear spot
if ($action === 'create') {
    $user_id = $_SESSION['user']['id'] ?? null;

    if (!$user_id) {
        echo json_encode(['success' => false, 'message' => 'Usuario no autenticado']);
        exit;
    }

    $name = $_POST['name'] ?? '';
    $region = $_POST['region'] ?? '';
    $description = $_POST['description'] ?? '';
    $marea = $_POST['marea'] ?? null;
    $viento = $_POST['viento'] ?? null;
    $swell = $_POST['swell'] ?? null;
    $dificultad = $_POST['dificultad'] ?? null;
    $acceso = $_POST['acceso'] ?? null;
    $latitude = $_POST['latitude'] ?? null;
    $longitude = $_POST['longitude'] ?? null;
    $creator_rating = $_POST['creator_rating'] ?? null;

    // Procesar imagen
    $fotoPath = null;
    if (isset($_FILES['foto']) && $_FILES['foto']['error'] === 0) {
        $uploadDir = 'uploads/';
        $fileName = uniqid() . '_' . basename($_FILES['foto']['name']);
        $targetPath = $uploadDir . $fileName;

        if (move_uploaded_file($_FILES['foto']['tmp_name'], $targetPath)) {
            $fotoPath = $targetPath;
        } else {
            echo json_encode(['success' => false, 'message' => 'Error al subir la imagen']);
            exit;
        }
    }

    $sql = "INSERT INTO spots 
            (user_id, name, region, description, marea, viento, swell, dificultad, acceso, latitude, longitude, creator_rating, fotos) 
            VALUES 
            (:user_id, :name, :region, :description, :marea, :viento, :swell, :dificultad, :acceso, :latitude, :longitude, :creator_rating, :fotos)";

    $stmt = $pdo->prepare($sql);
    $success = $stmt->execute([
        ':user_id' => $user_id,
        ':name' => $name,
        ':region' => $region,
        ':description' => $description,
        ':marea' => $marea,
        ':viento' => $viento,
        ':swell' => $swell,
        ':dificultad' => $dificultad,
        ':acceso' => $acceso,
        ':latitude' => $latitude,
        ':longitude' => $longitude,
        ':creator_rating' => $creator_rating,
        ':fotos' => $fotoPath,
    ]);

    echo json_encode([
        'success' => $success,
        'message' => $success ? 'Spot creado correctamente' : 'Error al insertar en la base de datos'
    ]);
    exit;
}

// Acción: comprobar si un spot es favorito del usuario logueado
if ($action === 'is-favorite' && $idSpot) {
    $user_id = $_SESSION['user']['id'] ?? null;

    if (!$user_id) {
        echo json_encode([
            'success' => false,
            'message' => 'Usuario no autenticado.'
        ]);
        exit;
    }

    $sql = "SELECT * FROM favorites WHERE user_id = :user_id AND spot_id = :spot_id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':user_id' => $user_id,
        ':spot_id' => $idSpot,
    ]);

    $isFavorite = $stmt->fetch() ? true : false;

    echo json_encode([
        'success' => true,
        'isFavorite' => $isFavorite
    ]);
    exit;
}
