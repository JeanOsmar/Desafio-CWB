/* =========================================================
   DESAFIO CWB — CÁLCULO DE PACE E HISTÓRICO (localStorage)
   ========================================================= */

// Chave única usada para guardar e ler os treinos no localStorage do navegador
const CHAVE_PACE = "desafio_cwb_historico_pace";

// Lê a lista de treinos guardados no localStorage (ou devolve um array vazio se ainda não houver)
function obterHistoricoPace() {
  const dadosSalvos = localStorage.getItem(CHAVE_PACE);
  if (!dadosSalvos) {
    return [];
  }
  return JSON.parse(dadosSalvos);
}

// Guarda a lista atualizada de treinos no localStorage em formato JSON
function guardarHistoricoPace(lista) {
  localStorage.setItem(CHAVE_PACE, JSON.stringify(lista));
}

// Formata um valor decimal em minutos (ex.: 5.5) para "5:30 min/km"
function formatarPace(paceDecimal) {
  const minutos = Math.floor(paceDecimal);
  let segundos = Math.round((paceDecimal - minutos) * 60);

  // Se arredondar para 60 segundos, soma 1 minuto e zera os segundos
  if (segundos === 60) {
    return `${minutos + 1}:00 min/km`;
  }

  const segundosFormatados = segundos < 10 ? `0${segundos}` : `${segundos}`;
  return `${minutos}:${segundosFormatados} min/km`;
}

// Configura o formulário de cálculo de pace na página dicas.html
function configurarCalculadoraPace() {
  const formPace = document.getElementById("form-pace");
  const resultadoDiv = document.getElementById("resultado-pace");

  // Só executa se estes elementos existirem na página atual
  if (!formPace || !resultadoDiv) {
    return;
  }

  formPace.addEventListener("submit", function (evento) {
    evento.preventDefault(); // Impede o recarregamento padrão da página

    const distancia = parseFloat(document.getElementById("distancia-km").value);
    const tempo = parseFloat(document.getElementById("tempo-min").value);

    // Validação simples para evitar divisão por zero ou valores inválidos
    if (isNaN(distancia) || isNaN(tempo) || distancia <= 0 || tempo <= 0) {
      resultadoDiv.innerHTML = "<p>Informe uma distância e um tempo válidos maiores que zero.</p>";
      return;
    }

    // Cálculo do pace médio (minutos por quilómetro)
    const paceDecimal = tempo / distancia;
    const paceFormatado = formatarPace(paceDecimal);

    const novoRegisto = {
      distanciaKm: distancia,
      tempoMin: tempo,
      paceDecimal: Number(paceDecimal.toFixed(2)),
      paceFormatado: paceFormatado,
      dataHora: new Date().toLocaleString("pt-BR")
    };

    // Adiciona o novo treino no início do histórico e guarda no localStorage
    const historico = obterHistoricoPace();
    historico.unshift(novoRegisto);
    guardarHistoricoPace(historico);

    // Exibe o resultado na tela do dicas.html
    resultadoDiv.innerHTML = `
      <h3>Pace calculado e guardado!</h3>
      <p><strong>Ritmo médio:</strong> ${paceFormatado} (${novoRegisto.paceDecimal} min/km)</p>
      <p><strong>Treino:</strong> ${distancia} km em ${tempo} min</p>
      <p><a href="inscricoes.html">Ver histórico completo em Minhas Inscrições →</a></p>
    `;

    formPace.reset();
  });
}

// Renderiza os registos guardados no localStorage na página inscricoes.html
function renderizarHistoricoInscricoes() {
  const listaDiv = document.getElementById("lista-inscricoes-local");

  // Só executa se este elemento existir na página atual
  if (!listaDiv) {
    return;
  }

  const historico = obterHistoricoPace();

  if (historico.length === 0) {
    listaDiv.innerHTML = `
      <p>Nenhum registo local encontrado ainda. Faça o <a href="cadastro.html">Cadastro do Atleta</a> ou registe o seu pace em <a href="dicas.html">Dicas de Corrida</a>.</p>
    `;
    return;
  }

  let itensHtml = "";
  for (let i = 0; i < historico.length; i++) {
    const item = historico[i];
    itensHtml += `
      <div class="card secao-espacada">
        <h3>Pace: ${item.paceFormatado}</h3>
        <p><strong>Distância:</strong> ${item.distanciaKm} km | <strong>Tempo:</strong> ${item.tempoMin} min</p>
        <p class="rodape-menor">Registado em: ${item.dataHora}</p>
      </div>
    `;
  }

  listaDiv.innerHTML = `
    ${itensHtml}
    <div class="secao-espacada">
      <button type="button" id="btn-limpar-pace" class="btn-secundario">Limpar histórico local</button>
    </div>
  `;

  const btnLimpar = document.getElementById("btn-limpar-pace");
  if (btnLimpar) {
    btnLimpar.addEventListener("click", function () {
      localStorage.removeItem(CHAVE_PACE);
      renderizarHistoricoInscricoes();
    });
  }
}

// Inicializa as funções assim que o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  configurarCalculadoraPace();
  renderizarHistoricoInscricoes();
});
/* =========================================================
   CADASTRO DE ATLETA COM FALLBACK LOCAL (GITHUB PAGES)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.querySelector('form[action*="cadastro.php"], #form-cadastro');
  if (!formCadastro) return;

  // Só ativa o fallback local fora do ambiente local com PHP (ex.: GitHub Pages)
  const estaEmServidorLocal =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (estaEmServidorLocal) return;

  formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = new FormData(formCadastro);
    const atleta = {
      nome: (dados.get("nome") || "").toString().trim(),
      email: (dados.get("email") || "").toString().trim(),
      telefone: (dados.get("telefone") || "").toString().trim(),
      percurso: (dados.get("percurso") || "").toString().trim(),
      modalidade: (dados.get("modalidade") || "").toString().trim(),
      kit: (dados.get("kit") || "").toString().trim(),
      dataCadastro: new Date().toISOString()
    };

    if (!atleta.nome || !atleta.email || !atleta.telefone) {
      alert("Preenche os campos obrigatórios antes de enviar.");
      return;
    }

    const chave = "desafioCwbAtletas";
    const listaAtual = JSON.parse(localStorage.getItem(chave) || "[]");
    listaAtual.push(atleta);
    localStorage.setItem(chave, JSON.stringify(listaAtual));

    let aviso = document.getElementById("aviso-cadastro-local");
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.id = "aviso-cadastro-local";
      aviso.style.marginTop = "16px";
      aviso.style.padding = "14px";
      aviso.style.borderRadius = "8px";
      aviso.style.backgroundColor = "#e8f5e9";
      aviso.style.color = "#1b4332";
      formCadastro.insertAdjacentElement("afterend", aviso);
    }

    aviso.innerHTML = `<strong>Cadastro registado neste navegador!</strong> Atleta: <strong>${atleta.nome}</strong> (${atleta.percurso || "Percurso a definir"}).`;
    formCadastro.reset();
  });
});
/* =========================================================
   CADASTRO DE ATLETA COM FALLBACK LOCAL (GITHUB PAGES)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const formCadastro = document.querySelector('form[action*="cadastro.php"], #form-cadastro');
  if (!formCadastro) return;

  // Só ativa o fallback local fora do servidor local com PHP (ex.: GitHub Pages)
  const estaEmServidorLocal =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (estaEmServidorLocal) return;

  formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const dados = new FormData(formCadastro);
    const atleta = {
      nome: (dados.get("nome") || "").toString().trim(),
      email: (dados.get("email") || "").toString().trim(),
      telefone: (dados.get("telefone") || "").toString().trim(),
      percurso: (dados.get("percurso") || "").toString().trim(),
      modalidade: (dados.get("modalidade") || "").toString().trim(),
      kit: (dados.get("kit") || "").toString().trim(),
      meia: (dados.get("meia") || "").toString().trim(),
      dataCadastro: new Date().toISOString()
    };

    if (!atleta.nome || !atleta.email || !atleta.telefone) {
      alert("Preenche os campos obrigatórios antes de enviar.");
      return;
    }

    const chave = "desafioCwbAtletas";
    const listaAtual = JSON.parse(localStorage.getItem(chave) || "[]");
    listaAtual.push(atleta);
    localStorage.setItem(chave, JSON.stringify(listaAtual));

    let aviso = document.getElementById("aviso-cadastro-local");
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.id = "aviso-cadastro-local";
      aviso.style.marginTop = "16px";
      aviso.style.padding = "14px";
      aviso.style.borderRadius = "8px";
      aviso.style.backgroundColor = "#e8f5e9";
      aviso.style.color = "#1b4332";
      formCadastro.insertAdjacentElement("afterend", aviso);
    }

    aviso.innerHTML = `<strong>Cadastro registado neste navegador!</strong> Atleta: <strong>${atleta.nome}</strong> • Percurso: <strong>${atleta.percurso || "A definir"}</strong> • ${atleta.meia}.`;
    formCadastro.reset();
  });
});