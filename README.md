# Desafio CWB — Trilhas e Corridas no Caminho do Itupava

Projeto *mobile-first* desenvolvido para divulgar trilhas, corridas e caminhadas no **Caminho do Itupava** (Serra do Mar / região de Curitiba), calcular e guardar o *pace* no navegador (`localStorage`) e registar atletas numa base de dados MySQL através de PHP.

## Percursos e Modalidades
* **1.ª Cachoeira:** percurso de entrada pela trilha com retorno pelo trajeto.
* **Casa do Barão:** percurso mais longo na Serra do Mar com **volta de trem incluída**.
* **Porto de Cima:** percurso estendido com **volta de trem incluída**.
* **Modalidades:** **Corrida** e **Caminhada com Guias** (acompanhamento de guias para conhecer os pontos com segurança).
* **Kits disponíveis:** apito de segurança, jaqueta corta-vento e mochila de hidratação.

## Mini Guia de Marca
| Elemento | Definição |
| :--- | :--- |
| **Cor principal** | `#1B4332` (Verde-Mata Escuro) |
| **Cor de apoio** | `#F8FAFC` (Fundo Off-White) |
| **Cor de destaque** | `#F97316` (Laranja Trilha para botões e ações) |
| **Cor do texto** | `#1E293B` (Grafite escuro) |
| **Fonte de títulos** | `'Montserrat', sans-serif` |
| **Fonte de textos** | `'Inter', sans-serif` |

## Estrutura do Projeto (`C:\xampp\htdocs\desafio-cwb`)
* `index.html` — página inicial com visão geral dos percursos, kits e *pace*.
* `provas.html` — detalhes dos 3 percursos, volta de trem, caminhada com guias e itens de kit.
* `dicas.html` — orientações práticas e calculadora de *pace* (`min/km`) ligada ao `localStorage`.
* `inscricoes.html` — consulta e limpeza do histórico local guardado no `localStorage`.
* `sobre.html` — proposta do projeto, regras de acompanhamento com guias e informações gerais.
* `cadastro.html` — formulário de cadastro de atleta e escolha de percurso, modalidade e kit.
* `conexao.php` — ligação PHP (`mysqli_connect`) à base de dados `desafio_cwb`.
* `cadastro.php` — receção via `POST` e inserção segura dos dados na tabela `atletas`.
* `style.css` — estilos *mobile-first* e responsivos com variáveis `:root`.
* `script.js` — cálculo de *pace* e persistência do histórico em `localStorage`.
* `img/` — pasta reservada para imagens do projeto.

## Como Executar Localmente
1. Manter o **Apache** ativo no XAMPP e o serviço/instância do **MySQL** em execução.
2. Criar a base de dados `desafio_cwb` e a tabela `atletas` no MySQL Workbench.
3. Configurar a ligação no `conexao.php` (`localhost`, utilizador, palavra-passe e base `desafio_cwb`).
4. Aceder no navegador a `http://localhost/desafio-cwb/index.html`.