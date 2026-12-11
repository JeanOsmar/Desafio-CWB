<?php
// Inclui o ficheiro de ligação ao banco de dados MySQL
include "conexao.php";

// Verifica se o formulário foi enviado pelo método POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Recebe os campos enviados pelo cadastro.html e limpa espaços extras
    $nome       = trim($_POST["nome"] ?? "");
    $email      = trim($_POST["email"] ?? "");
    $telefone   = trim($_POST["telefone"] ?? "");
    $percurso   = trim($_POST["percurso"] ?? "");
    $modalidade = trim($_POST["modalidade"] ?? "");
    $kit        = trim($_POST["kit"] ?? "");
    $meia = trim($_POST["meia"] ?? "");

    // Garante que os campos obrigatórios não estão vazios
    if ($nome !== "" && $email !== "" && $telefone !== "" && $percurso !== "" && $modalidade !== "" && $kit !== "") {

        // Prepara o comando SQL com parâmetros (?) para evitar SQL Injection
        $sql = "INSERT INTO atletas (nome, email, telefone, percurso, modalidade, kit, meia) VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = mysqli_prepare($conn, $sql);

        if ($stmt) {
            // Liga as 6 variáveis (todas strings = "ssssss") aos parâmetros do SQL
            mysqli_stmt_bind_param($stmt, "sssssss", $nome, $email, $telefone, $percurso, $modalidade, $kit, $meia);

            // Executa a inserção na tabela atletas
            if (mysqli_stmt_execute($stmt)) {
                echo "<h2>Cadastro realizado com sucesso!</h2>";
                echo "<p>Atleta: <strong>" . htmlspecialchars($nome) . "</strong> — Percurso: <strong>" . htmlspecialchars($percurso) . "</strong></p>";
                echo "<p>Meia: <strong>" . htmlspecialchars($meia) . "</strong></p>";
                echo '<p>Inscrição confirmada. <a href="https://chat.whatsapp.com/JwvtkScgJm9DqS5JqHJssw?s=cl&amp;p=a&amp;iam=2" target="_blank" rel="noopener noreferrer">Entrar no grupo do WhatsApp</a></p>';
                echo '<p><a href="cadastro.html">Voltar ao cadastro</a> | <a href="index.html">Ir para o início</a></p>';
            } else {
                echo "<p>Erro ao guardar o cadastro: " . htmlspecialchars(mysqli_stmt_error($stmt)) . "</p>";
            }

            mysqli_stmt_close($stmt);
        } else {
            echo "<p>Erro ao preparar a consulta SQL: " . htmlspecialchars(mysqli_error($conn)) . "</p>";
        }

    } else {
        echo "<p>Preencha todos os campos obrigatórios antes de enviar.</p>";
        echo '<p><a href="cadastro.html">Voltar ao formulário</a></p>';
    }

} else {
    // Se alguém abrir cadastro.php direto no navegador sem enviar formulário, volta para cadastro.html
    header("Location: cadastro.html");
    exit;
}

// Fecha a ligação ao banco de dados
mysqli_close($conn);
?>