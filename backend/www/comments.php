<?php
require_once 'cors.php';
require_once 'db_connection.php';
session_start();
header("Content-Type: application/json");

$action = $_GET['action'] ?? null;
$idSpot = $_GET['id'] ?? null;
$commentId = $_GET['comment_id'] ?? null;

// Acción: agregar comentario con puntuación
if ($action === 'add-comment') {
    $user_id = $_SESSION['user']['id'] ?? null;


    $spot_id = $_POST['spot_id'] ?? null;
    $comment = $_POST['comment'] ?? '';
    $rating = $_POST['rating'] ?? null;

    if (!$spot_id || $rating === null) {
        echo json_encode(['success' => false, 'message' => 'Datos incompletos.']);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO comments (user_id, spot_id, comment, rating) VALUES (:user_id, :spot_id, :comment, :rating)");
    $success = $stmt->execute([
        ':user_id' => $user_id,
        ':spot_id' => $spot_id,
        ':comment' => $comment,
        ':rating' => $rating
    ]);

    echo json_encode([
        'success' => $success,
        'message' => $success ? 'Comentario creado correctamente.' : 'Error al guardar comentario.'
    ]);
    exit;
}


// Acción: listar comentarios por spot
if ($action === 'comments-by-spot' && $idSpot) {
    $sql = "SELECT 
                comments.id,
                comments.comment,
                comments.rating,
                comments.created_at,
                users.name AS user_name
            FROM comments
            JOIN users ON comments.user_id = users.id
            WHERE comments.spot_id = :id
            ORDER BY comments.created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $idSpot]);
    $result = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $result
    ]);
    exit;
}

// Acción: eliminar un comentario por ID
if ($action === 'delete-comment' && $commentId) {
    $sql = "DELETE FROM comments WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $success = $stmt->execute([':id' => $commentId]);

    echo json_encode([
        'success' => $success,
        'message' => $success ? 'Comentario eliminado correctamente.' : 'Error al eliminar comentario.'
    ]);
    exit;
}

// Si no se reconoce ninguna acción válida
echo json_encode([
    'success' => false,
    'message' => 'Acción no válida.'
]);
exit;
