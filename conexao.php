<?php
$servidor = "localhost";
$usuario = "root";
$senha = "admin@123"; // coloque aqui a senha do MySQL do laboratório, se tiver
$banco = "desafio_cwb";

$conn = mysqli_connect($servidor, $usuario, $senha, $banco);

if (!$conn) {
    die("Falha na conexão: " . mysqli_connect_error());
}
?>