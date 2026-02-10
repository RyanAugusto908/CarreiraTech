<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"), true);
$email = $data['email'] ?? '';
$senha = $data['senha'] ?? '';

if (!$email || !$senha) {
    http_response_code(400);
    echo json_encode(["error" => "Email e senha são obrigatórios."]);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM usuarios WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user && password_verify($senha, $user['senha'])) {
    echo json_encode([
        "message" => "Login bem-sucedido",
        "token" => bin2hex(random_bytes(16)), // Token aleatório simples
        "user" => [
            "id" => $user['id'],
            "nome" => $user['nome'],
            "email" => $user['email']
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode(["error" => "Email ou senha incorretos."]);
}