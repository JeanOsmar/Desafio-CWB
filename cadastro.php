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
    $bilhete_trem = (($_POST["bilhete_trem"] ?? "") === "Sim" && in_array($percurso, ["Casa do Barão", "Porto de Cima"], true)) ? "Sim" : "Não";

    // Garante que os campos obrigatórios não estão vazios
    if ($nome !== "" && $email !== "" && $telefone !== "" && $percurso !== "" && $modalidade !== "" && $kit !== "") {

        // Prepara o comando SQL com parâmetros (?) para evitar SQL Injection
        $sql = "INSERT INTO atletas (nome, email, telefone, percurso, modalidade, kit, meia, bilhete_trem) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = mysqli_prepare($conn, $sql);

        if ($stmt) {
            mysqli_stmt_bind_param($stmt, "ssssssss", $nome, $email, $telefone, $percurso, $modalidade, $kit, $meia, $bilhete_trem);

            // Executa a inserção na tabela atletas
            if (mysqli_stmt_execute($stmt)) {
                $valor_kit = ["Básico (Apito)" => 0, "Corta-Vento" => 75, "Hidratação" => 75, "Completo" => 130][$kit] ?? 0;
                $valor_trem = $bilhete_trem === "Sim" ? 45 : 0;
                $valor_adicionais = number_format($valor_kit + $valor_trem, 2, ",", ".");
                                $nome_seguro = htmlspecialchars($nome, ENT_QUOTES, "UTF-8");
                $percurso_exibicao = $percurso === "1a Cachoeira" ? "1° Cachoeira" : $percurso;
                $percurso_seguro = htmlspecialchars($percurso_exibicao, ENT_QUOTES, "UTF-8");
                                $modalidade_segura = htmlspecialchars($modalidade, ENT_QUOTES, "UTF-8");
                                $kit_seguro = htmlspecialchars($kit, ENT_QUOTES, "UTF-8");
                                $meia_segura = htmlspecialchars($meia, ENT_QUOTES, "UTF-8");
                                ?>
                                <!DOCTYPE html>
                                <html lang="pt-BR">
                                <head>
                                    <meta charset="UTF-8">
                                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                    <title>Inscrição confirmada — Desafio CWB</title>
                                    <link rel="preconnect" href="https://fonts.googleapis.com">
                                    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@700;800&display=swap" rel="stylesheet">
                                    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
                                      <link rel="stylesheet" href="style.css?v=confirmacao-mosaico-2">
                                </head>
                                <body class="pagina-sucesso">
                                    <main class="sucesso-fundo">
                                        <div class="sucesso-slides" aria-hidden="true">
                                            <div class="sucesso-slide" style="background-image: url('img/cachoeira.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/corrida.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/corridaa.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/mata.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/trem.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/trilha.jpg.png')"></div>
                                            <div class="sucesso-slide" style="background-image: url('img/trilho.jpg.png')"></div>
                                        </div>
                                        <div class="sucesso-conteudo container">
                                            <a class="sucesso-logo" href="index.html">
                                                <span class="material-icons" aria-hidden="true">terrain</span>
                                                <span>DESAFIO <strong>CWB</strong></span>
                                            </a>

                                            <section class="sucesso-mensagem" aria-labelledby="titulo-sucesso">
                                                <p class="sucesso-status"><span class="material-icons" aria-hidden="true">check_circle</span> Inscrição confirmada</p>
                                                <h1 id="titulo-sucesso">A trilha te espera, <?= $nome_seguro ?>.</h1>
                                                <p class="sucesso-intro">Seu cadastro foi registrado. Confira os detalhes da sua participação.</p>

                                                <dl class="sucesso-detalhes">
                                                    <div><dt>Percurso</dt><dd><?= $percurso_seguro ?></dd></div>
                                                    <div><dt>Modalidade</dt><dd><?= $modalidade_segura ?></dd></div>
                                                    <div><dt>Kit</dt><dd><?= $kit_seguro ?></dd></div>
                                                    <div><dt>Meia</dt><dd><?= $meia_segura ?></dd></div>
                                                    <div><dt>Bilhete de trem</dt><dd><?= $bilhete_trem === "Sim" ? "Adicionado — R$ 45,00" : "Não adicionado" ?></dd></div>
                                                </dl>

                                                <div class="sucesso-valor">
                                                    <span>Inscrição base</span>
                                                    <strong>1 kg de alimento não perecível</strong>
                                                    <span class="sucesso-valor-extra">Adicionais a preço de custo: R$ <?= $valor_adicionais ?></span>
                                                </div>

                                                <div class="sucesso-acoes">
                                                    <a class="sucesso-whatsapp" href="https://chat.whatsapp.com/JwvtkScgJm9DqS5JqHJssw?s=cl&amp;p=a&amp;iam=2" target="_blank" rel="noopener noreferrer">
                                                        <span class="material-icons" aria-hidden="true">chat</span>
                                                        Entrar no grupo do WhatsApp
                                                    </a>
                                                    <a class="sucesso-voltar" href="cadastro.html">Voltar ao cadastro</a>
                                                    <a class="sucesso-inicio" href="index.html">Ir para o início</a>
                                                </div>
                                            </section>
                                        </div>
                                    </main>
                                </body>
                                </html>
                                <?php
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