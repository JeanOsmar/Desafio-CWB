/* =========================================================
   DESAFIO CWB — CÁLCULO DE PACE E HISTÓRICO (localStorage)
   ========================================================= */

const CHAVE_PACE = "desafio_cwb_historico_pace";

function obterHistoricoPace() {
  const dadosSalvos = localStorage.getItem(CHAVE_PACE);
  if (!dadosSalvos) {
    return [];
  }
  return JSON.parse(dadosSalvos);
}

function guardarHistoricoPace(lista) {
  localStorage.setItem(CHAVE_PACE, JSON.stringify(lista));
}

function formatarPace(paceDecimal) {
  const minutos = Math.floor(paceDecimal);
  let segundos = Math.round((paceDecimal - minutos) * 60);

  if (segundos === 60) {
    return `${minutos + 1}:00 min/km`;
  }

  const segundosFormatados = segundos < 10 ? `0${segundos}` : `${segundos}`;
  return `${minutos}:${segundosFormatados} min/km`;
}

function configurarCalculadoraPace() {
  const formPace = document.getElementById("form-pace");
  const resultadoDiv = document.getElementById("resultado-pace");

  if (!formPace || !resultadoDiv) {
    return;
  }

  formPace.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const distancia = parseFloat(document.getElementById("distancia-km").value);
    const tempo = parseFloat(document.getElementById("tempo-min").value);

    if (isNaN(distancia) || isNaN(tempo) || distancia <= 0 || tempo <= 0) {
      resultadoDiv.innerHTML = "<p>Informe uma distância e um tempo válidos maiores que zero.</p>";
      return;
    }

    const paceDecimal = tempo / distancia;
    const paceFormatado = formatarPace(paceDecimal);

    const novoRegisto = {
      distanciaKm: distancia,
      tempoMin: tempo,
      paceDecimal: Number(paceDecimal.toFixed(2)),
      paceFormatado: paceFormatado,
      dataHora: new Date().toLocaleString("pt-BR")
    };

    const historico = obterHistoricoPace();
    historico.unshift(novoRegisto);
    guardarHistoricoPace(historico);

    resultadoDiv.innerHTML = `
      <h3>Pace calculado e guardado!</h3>
      <p><strong>Ritmo médio:</strong> ${paceFormatado} (${novoRegisto.paceDecimal} min/km)</p>
      <p><strong>Treino:</strong> ${distancia} km em ${tempo} min</p>
      <p><a href="inscricoes.html">Ver histórico completo em Minhas Inscrições →</a></p>
    `;

    formPace.reset();
  });
}

function renderizarHistoricoInscricoes() {
  const listaDiv = document.getElementById("lista-inscricoes-local");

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

/* =========================================================
   CADASTRO DE ATLETA COM FALLBACK LOCAL (GITHUB PAGES)
   ========================================================= */
function configurarCadastroLocal() {
  const formCadastro = document.querySelector("main form") || document.querySelector("form");
  if (!formCadastro || formCadastro.id === "form-pace") return;

  const campoBilheteTrem = document.getElementById("campo-bilhete-trem");
  const avisoTrem = document.getElementById("aviso-trem");
  const percursoSelect = formCadastro.elements.namedItem("percurso");
  const atualizarOpcaoTrem = () => {
    if (!campoBilheteTrem || !percursoSelect) return;
    const permiteTrem = ["Casa do Barão", "Porto de Cima"].includes(percursoSelect.value);
    campoBilheteTrem.hidden = !permiteTrem;
    campoBilheteTrem.style.display = permiteTrem ? "flex" : "none";
    if (avisoTrem) {
      avisoTrem.textContent = permiteTrem
        ? "Este percurso permite adicionar o bilhete de volta de trem por R$ 45,00. Marque a opção abaixo se desejar."
        : "O bilhete de volta de trem (R$ 45,00) está disponível para Casa do Barão ou Porto de Cima. Selecione um desses percursos para adicioná-lo.";
    }
    if (!permiteTrem) {
      const bilheteTrem = formCadastro.elements.namedItem("bilhete_trem");
      if (bilheteTrem) bilheteTrem.checked = false;
    }
  };

  if (percursoSelect) {
    percursoSelect.addEventListener("change", atualizarOpcaoTrem);
    atualizarOpcaoTrem();
  }

  // Só ativa o fallback local fora do servidor local com PHP (ex.: GitHub Pages)
  const estaEmServidorLocal =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (estaEmServidorLocal) return;

  formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const campos = Object.fromEntries(new FormData(formCadastro).entries());
    const nome = (campos.nome || "").trim();
    const email = (campos.email || "").trim();
    const telefone = (campos.telefone || "").trim();
    const percurso = (campos.percurso || "").trim();
    const modalidade = (campos.modalidade || "").trim();
    const kit = (campos.kit || "").trim();
    const meia = (campos.meia || "").trim();
    const bilheteTrem = campos.bilhete_trem === "Sim" ? "Sim" : "Não";

    if (!formCadastro.checkValidity()) {
      formCadastro.reportValidity();
      return;
    }

    const atleta = {
      nome,
      email,
      telefone,
      percurso,
      modalidade,
      kit,
      meia,
      bilhete_trem: bilheteTrem,
      dataCadastro: new Date().toISOString()
    };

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

    const percursoExibicao = atleta.percurso === "1a Cachoeira"
      ? "1° Cachoeira"
      : atleta.percurso || "A definir";
    const valorKit = { "Básico (Apito)": 0, "Corta-Vento": 75, Hidratação: 75, Completo: 130 }[atleta.kit] || 0;
    const valorTrem = atleta.bilhete_trem === "Sim" ? 45 : 0;
    const adicionais = valorKit + valorTrem;
    const nomeAtleta = document.createElement("strong");
    nomeAtleta.textContent = atleta.nome;
    const percursoAtleta = document.createElement("strong");
    percursoAtleta.textContent = percursoExibicao;
    const linkGrupo = document.createElement("a");
    linkGrupo.href = "https://chat.whatsapp.com/JwvtkScgJm9DqS5JqHJssw?s=cl&p=a&iam=2";
    linkGrupo.target = "_blank";
    linkGrupo.rel = "noopener noreferrer";
    linkGrupo.textContent = "Entrar no grupo do WhatsApp";

    aviso.replaceChildren(
      document.createElement("strong"),
      document.createTextNode(" Atleta: "),
      nomeAtleta,
      document.createTextNode(" • Percurso: "),
      percursoAtleta,
      document.createTextNode(` • ${atleta.meia || "Meia não informada"}. Inscrição base: 1 kg de alimento. Adicionais: R$ ${adicionais.toFixed(2).replace(".", ",")}. Acesse o grupo: `),
      linkGrupo
    );
    aviso.firstElementChild.textContent = "Cadastro registado neste navegador!";
    formCadastro.reset();
  });
}

// Inicializa todas as funções assim que a página carregar
document.addEventListener("DOMContentLoaded", function () {
  configurarCalculadoraPace();
  renderizarHistoricoInscricoes();
  configurarCadastroLocal();
});