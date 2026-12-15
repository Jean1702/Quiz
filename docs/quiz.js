// Redireciona para o index.html sempre que a página for recarregada
(function redirecionarSeRecarregou() {
  const navEntry = performance.getEntriesByType?.("navigation")?.[0];
  const ehReload =
    navEntry?.type === "reload" || performance.navigation?.type === 1;
  if (ehReload) {
    window.location.replace("index.html");
  }
})();

const SUPABASE_URL = "https://bgdxubdogdoaouubrhpd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_JGRkLleG3zvaAa_La3eOeA_KysNAalY";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
);

const MAX_OPCOES = 6;
const TEMPO_FEEDBACK_MS = 1300;

const telas = {
  nome: document.getElementById("tela-nome"),
  pergunta: document.getElementById("tela-pergunta"),
  ranking: document.getElementById("tela-ranking"),
  criar: document.getElementById("tela-criar"),
};

const tituloQuizAtual = document.getElementById("titulo-quiz-atual");
const inputNome = document.getElementById("input-nome");
const btnIniciar = document.getElementById("btn-iniciar");
const linkPrincipalInicio = document.getElementById(
  "link-quiz-principal-inicio",
);
const linkPrincipalRank = document.getElementById("link-quiz-principal-rank");

const contadorPergunta = document.getElementById("contador-pergunta");
const pontosAtuais = document.getElementById("pontos-atuais");
const btnMute = document.getElementById("btn-mute");
const enunciadoPergunta = document.getElementById("enunciado-pergunta");
const gradeOpcoes = document.getElementById("grade-opcoes");
const feedbackResposta = document.getElementById("feedback-resposta");
const btnConfirmar = document.getElementById("btn-confirmar");

const resumoJogador = document.getElementById("resumo-jogador");
const listaRanking = document.getElementById("lista-ranking");
const btnJogarNovamente = document.getElementById("btn-jogar-novamente");
const btnAbrirCriador = document.getElementById("btn-abrir-criador");

const inputTituloNovoQuiz = document.getElementById("input-titulo-novo-quiz");
const indicadorPerguntaCriador = document.getElementById(
  "indicador-pergunta-criador",
);
const palcoPerguntaCriador = document.getElementById("palco-pergunta-criador");
const btnPergAnterior = document.getElementById("btn-perg-anterior");
const btnAddPergunta = document.getElementById("btn-add-pergunta");
const btnPergProxima = document.getElementById("btn-perg-proxima");
const btnVoltarRanking = document.getElementById("btn-voltar-ranking");
const btnSalvarQuiz = document.getElementById("btn-salvar-quiz");
const boxLinkCriado = document.getElementById("box-link-criado");
const inputLinkGerado = document.getElementById("input-link-gerado");
const btnCopiarLink = document.getElementById("btn-copiar-link");
const btnWhatsappLink = document.getElementById("btn-whatsapp-link");
const btnAbrirQuizCriado = document.getElementById("btn-abrir-quiz-criado");

let estado = {
  quizAtual: null,
  jogadorId: null,
  nomeJogador: "",
  perguntas: [],
  indiceAtual: 0,
  opcaoSelecionadaId: null,
  pontuacao: 0,
  respondida: false,
};

let rascunhoQuiz = {
  perguntas: [],
  indiceAtual: 0,
};

let ultimoCliqueAddPergunta = 0;

const PLAYLIST_AUDIO = [
  "audio/musica-01.mp3",
  "audio/musica-02.mp3",
  "audio/musica-03.mp3",
  "audio/musica-04.mp3",
  "audio/musica-05.mp3",
  "audio/musica-06.mp3",
  "audio/musica-07.mp3",
  "audio/musica-08.mp3",
  "audio/musica-09.mp3",
  "audio/musica-10.mp3",
  "audio/musica-11.mp3",
  "audio/musica-12.mp3",
  "audio/musica-13.mp3",
  "audio/musica-14.mp3",
  "audio/musica-15.mp3",
  "audio/musica-16.mp3",
  "audio/musica-17.mp3",
  "audio/musica-18.mp3",
  "audio/musica-19.mp3",
  "audio/musica-20.mp3",
  "audio/musica-21.mp3",
  "audio/musica-22.mp3",
  "audio/musica-23.mp3",
  "audio/musica-24.mp3",
  "audio/musica-25.mp3",
  "audio/musica-26.mp3",
  "audio/musica-27.mp3",
  "audio/musica-28.mp3",
  "audio/musica-29.mp3",
  "audio/musica-30.mp3",
  "audio/musica-31.mp3",
  "audio/musica-32.mp3",
  "audio/musica-33.mp3",
  "audio/musica-34.mp3",
  "audio/musica-35.mp3",
  "audio/musica-36.mp3",
  "audio/musica-37.mp3",
  "audio/musica-38.mp3",
  "audio/musica-39.mp3",
  "audio/musica-40.mp3",
  "audio/musica-41.mp3",
];

const audioQuiz = new Audio();
audioQuiz.preload = "auto";
audioQuiz.volume = 0.45;

let filaMusicasQuiz = [];
let indiceMusicaQuiz = 0;
let musicaAtivaNoQuiz = false;

function atualizarBotaoMute() {
  if (!btnMute) return;
  const silenciado = audioQuiz.muted;
  btnMute.textContent = silenciado ? "🔇" : "🔊";
  btnMute.classList.toggle("silenciado", silenciado);
  btnMute.setAttribute(
    "aria-label",
    silenciado ? "Ativar música" : "Silenciar música",
  );
  btnMute.title = silenciado ? "Ativar música" : "Silenciar música";
}

function iniciarPlaylistQuiz() {
  filaMusicasQuiz = embaralharArray(PLAYLIST_AUDIO);
  indiceMusicaQuiz = 0;
  musicaAtivaNoQuiz = true;
  atualizarBotaoMute();
}

function tocarMusicaDaPergunta() {
  if (!musicaAtivaNoQuiz || !PLAYLIST_AUDIO.length) return;

  if (!filaMusicasQuiz.length || indiceMusicaQuiz >= filaMusicasQuiz.length) {
    filaMusicasQuiz = embaralharArray(PLAYLIST_AUDIO);
    indiceMusicaQuiz = 0;
  }

  const faixa = filaMusicasQuiz[indiceMusicaQuiz];
  indiceMusicaQuiz += 1;

  audioQuiz.pause();
  audioQuiz.src = faixa;
  audioQuiz.currentTime = 0;
  audioQuiz.play().catch((err) => {
    console.warn("Não foi possível reproduzir o áudio:", faixa, err);
  });
}

function pararMusicaQuiz() {
  musicaAtivaNoQuiz = false;
  audioQuiz.pause();
  audioQuiz.currentTime = 0;
  audioQuiz.removeAttribute("src");
  audioQuiz.load();
}

function embaralharArray(itens) {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function mostrarTela(nomeTela) {
  Object.values(telas).forEach((el) => {
    if (el) el.classList.remove("ativa");
  });
  if (telas[nomeTela]) {
    telas[nomeTela].classList.add("ativa");
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

function escaparHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}

function obterChaveDispositivoQuiz(quiz) {
  const identificador = quiz?.slug || quiz?.id || "principal";
  return `quiz_aninha_concluido_${identificador}`;
}

function lerRegistroDispositivo(quiz) {
  try {
    const bruto = localStorage.getItem(obterChaveDispositivoQuiz(quiz));
    return bruto ? JSON.parse(bruto) : null;
  } catch {
    return null;
  }
}

function salvarRegistroDispositivo(quiz, dados) {
  try {
    localStorage.setItem(
      obterChaveDispositivoQuiz(quiz),
      JSON.stringify(dados),
    );
  } catch (err) {
    console.warn("Não foi possível salvar no localStorage:", err);
  }
}

async function carregarQuizDaUrl() {
  const params = new URLSearchParams(window.location.search);
  const slugUrl = params.get("quiz");

  let quiz = null;

  if (slugUrl) {
    const { data } = await supabaseClient
      .from("quizzes")
      .select("id, slug, titulo, eh_principal")
      .eq("slug", slugUrl)
      .maybeSingle();
    quiz = data;
  }

  if (!quiz) {
    const { data, error } = await supabaseClient
      .from("quizzes")
      .select("id, slug, titulo, eh_principal")
      .eq("eh_principal", true)
      .limit(1)
      .single();

    if (error) throw error;
    quiz = data;
  }

  estado.quizAtual = quiz;
  if (tituloQuizAtual) tituloQuizAtual.textContent = quiz.titulo;
  document.title = quiz.titulo;

  const mostrarVoltarPrincipal = !quiz.eh_principal;
  if (linkPrincipalInicio) {
    linkPrincipalInicio.classList.toggle("escondido", !mostrarVoltarPrincipal);
  }
  if (linkPrincipalRank) {
    linkPrincipalRank.classList.toggle("escondido", !mostrarVoltarPrincipal);
  }
}

async function carregarPerguntas(quizId) {
  const { data: perguntas, error: errPerg } = await supabaseClient
    .from("quiz_perguntas")
    .select("id, ordem, enunciado")
    .eq("quiz_id", quizId)
    .order("ordem", { ascending: true });

  if (errPerg) throw errPerg;
  if (!perguntas || !perguntas.length) return [];

  const idsPerguntas = perguntas.map((p) => p.id);

  const { data: opcoes, error: errOpc } = await supabaseClient
    .from("quiz_opcoes")
    .select("id, pergunta_id, texto, imagem_url, ordem")
    .in("pergunta_id", idsPerguntas)
    .order("ordem", { ascending: true });

  if (errOpc) throw errOpc;

  return perguntas.map((p) => ({
    ...p,
    opcoes: embaralharArray(
      (opcoes || [])
        .filter((o) => o.pergunta_id === p.id)
        .slice(0, MAX_OPCOES)
    ),
  }));
}

function renderizarPergunta() {
  const pergunta = estado.perguntas[estado.indiceAtual];
  const total = estado.perguntas.length;

  estado.opcaoSelecionadaId = null;
  estado.respondida = false;

  contadorPergunta.textContent = `Pergunta ${estado.indiceAtual + 1}/${total}`;
  pontosAtuais.textContent = `${estado.pontuacao} pts`;
  enunciadoPergunta.textContent = pergunta.enunciado;

  feedbackResposta.textContent = "";
  feedbackResposta.className = "feedback-resposta";

  btnConfirmar.disabled = true;

  const qtd = Math.max(2, Math.min(MAX_OPCOES, pergunta.opcoes.length));
  gradeOpcoes.dataset.qtd = String(qtd);
  gradeOpcoes.innerHTML = "";

  pergunta.opcoes.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "opcao-item";
    botao.dataset.opcaoId = opcao.id;

    if (opcao.imagem_url) {
      const img = document.createElement("img");
      img.className = "opcao-img";
      img.src = opcao.imagem_url;
      img.alt = opcao.texto || "Opção de imagem";
      img.draggable = false;
      botao.appendChild(img);
    }

    if (opcao.texto) {
      const span = document.createElement("span");
      span.className = "opcao-texto";
      span.textContent = opcao.texto;
      botao.appendChild(span);
    }

    botao.addEventListener("click", () => {
      if (estado.respondida) return;

      estado.opcaoSelecionadaId = opcao.id;
      gradeOpcoes.querySelectorAll(".opcao-item").forEach((el) => {
        el.classList.toggle("selecionada", el.dataset.opcaoId === opcao.id);
      });
      btnConfirmar.disabled = false;
    });

    gradeOpcoes.appendChild(botao);
  });

  tocarMusicaDaPergunta();
  mostrarTela("pergunta");
}

async function confirmarResposta() {
  if (!estado.opcaoSelecionadaId || estado.respondida) return;

  btnConfirmar.disabled = true;
  const ehUltima = estado.indiceAtual === estado.perguntas.length - 1;

  const { data, error } = await supabaseClient.rpc("responder_pergunta", {
    p_jogador_id: estado.jogadorId,
    p_opcao_id: estado.opcaoSelecionadaId,
    p_eh_ultima: ehUltima,
  });

  if (error) {
    console.error(error);
    feedbackResposta.textContent = "Erro ao validar resposta. Tente de novo.";
    feedbackResposta.className = "feedback-resposta errado";
    btnConfirmar.disabled = false;
    return;
  }

  estado.respondida = true;
  estado.pontuacao = data.pontuacao;
  pontosAtuais.textContent = `${estado.pontuacao} pts`;

  const botoes = gradeOpcoes.querySelectorAll(".opcao-item");
  botoes.forEach((btn) => {
    btn.disabled = true;
    btn.classList.remove("selecionada");

    if (btn.dataset.opcaoId === data.certa_id) {
      btn.classList.add("correta");
    } else if (
      btn.dataset.opcaoId === estado.opcaoSelecionadaId &&
      !data.acertou
    ) {
      btn.classList.add("errada");
    }
  });

  if (data.acertou) {
    feedbackResposta.textContent = "EBAAAA!! ✨";
    feedbackResposta.className = "feedback-resposta certo";
  } else {
    feedbackResposta.textContent = "Tadinho(a)!! 💜";
    feedbackResposta.className = "feedback-resposta errado";
  }

  setTimeout(async () => {
    if (!ehUltima) {
      estado.indiceAtual += 1;
      renderizarPergunta();
    } else {
      await carregarEExibirRanking();
    }
  }, TEMPO_FEEDBACK_MS);
}

async function carregarEExibirRanking() {
  salvarRegistroDispositivo(estado.quizAtual, {
    jogadorId: estado.jogadorId,
    nomeJogador: estado.nomeJogador,
    pontuacao: estado.pontuacao,
  });

  const { data, error } = await supabaseClient.rpc("obter_ranking", {
    p_quiz_id: estado.quizAtual.id,
  });

  if (error) {
    console.error(error);
    listaRanking.innerHTML = `<li class="item-ranking"><span>Não foi possível carregar o ranking.</span></li>`;
    pararMusicaQuiz();
    mostrarTela("ranking");
    return;
  }

  const rankingOrdenado = [...(data || [])].sort((a, b) => {
    if (b.pontuacao !== a.pontuacao) return b.pontuacao - a.pontuacao;
    return a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
  });

  resumoJogador.textContent = `${estado.nomeJogador}, você fez ${estado.pontuacao} ${
    estado.pontuacao === 1 ? "ponto" : "pontos"
  }!`;

  listaRanking.innerHTML = "";
  rankingOrdenado.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className =
      "item-ranking" + (item.id === estado.jogadorId ? " destaque" : "");
    li.innerHTML = `
      <span>#${idx + 1} ${escaparHtml(item.nome)}</span>
      <span>${item.pontuacao} pts</span>
    `;
    listaRanking.appendChild(li);
  });

  pararMusicaQuiz();
  mostrarTela("ranking");
}

/* ===== Criador de Quiz Dinâmico (UI/UX amigável) ===== */
function criarOpcaoVazia(correta = false) {
  return { texto: "", imagem_url: "", eh_correta: correta };
}

function criarPerguntaVazia() {
  return {
    enunciado: "",
    opcoes: [criarOpcaoVazia(true), criarOpcaoVazia(false)],
  };
}

function sincronizarPerguntaAtualDoDom() {
  const pergunta = rascunhoQuiz.perguntas[rascunhoQuiz.indiceAtual];
  if (!pergunta || !palcoPerguntaCriador) return;

  const inputEnunciado = palcoPerguntaCriador.querySelector(".input-enunciado");
  if (inputEnunciado) {
    pergunta.enunciado = inputEnunciado.value;
  }

  const linhas = [
    ...palcoPerguntaCriador.querySelectorAll(".card-opcao-criador"),
  ];
  if (linhas.length) {
    pergunta.opcoes = linhas.map((linha) => ({
      texto: linha.querySelector(".input-op-texto").value,
      imagem_url: linha.querySelector(".input-op-img").value,
      eh_correta: linha.querySelector(".radio-correta").checked,
    }));
  }
}

function renderizarEtapaCriador() {
  const total = rascunhoQuiz.perguntas.length;
  const idx = rascunhoQuiz.indiceAtual;
  const pergunta = rascunhoQuiz.perguntas[idx];

  if (indicadorPerguntaCriador) {
    indicadorPerguntaCriador.textContent = `Pergunta ${idx + 1} de ${total}`;
  }
  if (btnPergAnterior) btnPergAnterior.disabled = idx === 0;
  if (btnPergProxima) btnPergProxima.disabled = idx >= total - 1;

  const nomeRadio = `correta_etapa_${idx}`;
  const temCorreta = pergunta.opcoes.some((o) => o.eh_correta);
  if (!temCorreta && pergunta.opcoes[0]) {
    pergunta.opcoes[0].eh_correta = true;
  }

  palcoPerguntaCriador.innerHTML = `
    <div class="bloco-pergunta-criador">
      <div class="topo-bloco-criador">
        <label class="rotulo-campo">2. Escreva a pergunta ${idx + 1}</label>
        ${
          total > 1
            ? `<button type="button" class="botao-pequeno botao-perigo btn-rem-perg">Excluir</button>`
            : ""
        }
      </div>

      <input
        type="text"
        class="campo-criador input-enunciado"
        placeholder="Ex: Qual minha cor favorita?"
        value="${escaparHtml(pergunta.enunciado)}"
      />

      <div class="rotulo-opcoes-topo">
        <span class="rotulo-campo">3. Opções de resposta</span>
        <span class="dica-correta">Toque na bolinha da certa</span>
      </div>

      <div class="lista-opcoes-criador"></div>

      <div class="acoes-bloco-criador">
        <button
          type="button"
          class="botao-pequeno btn-add-op"
          ${pergunta.opcoes.length >= MAX_OPCOES ? "disabled" : ""}
        >
          + Adicionar opção (${pergunta.opcoes.length}/${MAX_OPCOES})
        </button>
      </div>
    </div>
  `;

  const listaOpcoes = palcoPerguntaCriador.querySelector(
    ".lista-opcoes-criador",
  );

  pergunta.opcoes.forEach((op, opIndex) => {
    const card = document.createElement("div");
    card.className =
      "card-opcao-criador" + (op.eh_correta ? " opcao-marcada-correta" : "");
    card.innerHTML = `
      <div class="topo-opcao-criador">
        <label class="label-correta">
          <input type="radio" class="radio-correta" name="${nomeRadio}" ${op.eh_correta ? "checked" : ""} />
          <span>${op.eh_correta ? "✓ Resposta certa" : `Opção ${opIndex + 1}`}</span>
        </label>
        ${
          pergunta.opcoes.length > 2
            ? `<button type="button" class="btn-rem-op" title="Remover opção">✕</button>`
            : ""
        }
      </div>
      <input
        type="text"
        class="campo-criador input-op-texto"
        placeholder="Digite o texto da opção..."
        value="${escaparHtml(op.texto)}"
      />
      <input
        type="url"
        class="campo-criador campo-url-opcional input-op-img"
        placeholder="Link da imagem (opcional)"
        value="${escaparHtml(op.imagem_url)}"
      />
    `;

    card.querySelector(".radio-correta").addEventListener("change", () => {
      sincronizarPerguntaAtualDoDom();
      renderizarEtapaCriador();
    });

    card.querySelector(".input-op-texto").addEventListener("input", (e) => {
      op.texto = e.target.value;
    });

    card.querySelector(".input-op-img").addEventListener("input", (e) => {
      op.imagem_url = e.target.value;
    });

    const btnRemOp = card.querySelector(".btn-rem-op");
    if (btnRemOp) {
      btnRemOp.addEventListener("click", () => {
        sincronizarPerguntaAtualDoDom();
        if (pergunta.opcoes.length <= 2) return;
        const eraCorreta = pergunta.opcoes[opIndex]?.eh_correta;
        pergunta.opcoes.splice(opIndex, 1);
        if (eraCorreta && pergunta.opcoes[0]) {
          pergunta.opcoes[0].eh_correta = true;
        }
        renderizarEtapaCriador();
      });
    }

    listaOpcoes.appendChild(card);
  });

  palcoPerguntaCriador
    .querySelector(".input-enunciado")
    .addEventListener("input", (e) => {
      pergunta.enunciado = e.target.value;
    });

  palcoPerguntaCriador
    .querySelector(".btn-add-op")
    .addEventListener("click", () => {
      sincronizarPerguntaAtualDoDom();
      if (pergunta.opcoes.length >= MAX_OPCOES) return;
      pergunta.opcoes.push(criarOpcaoVazia(false));
      renderizarEtapaCriador();
    });

  const btnRemPerg = palcoPerguntaCriador.querySelector(".btn-rem-perg");
  if (btnRemPerg) {
    btnRemPerg.addEventListener("click", () => {
      rascunhoQuiz.perguntas.splice(idx, 1);
      if (rascunhoQuiz.indiceAtual >= rascunhoQuiz.perguntas.length) {
        rascunhoQuiz.indiceAtual = Math.max(
          0,
          rascunhoQuiz.perguntas.length - 1,
        );
      }
      renderizarEtapaCriador();
    });
  }
}

function abrirCriador() {
  if (inputTituloNovoQuiz) inputTituloNovoQuiz.value = "";
  if (boxLinkCriado) boxLinkCriado.classList.add("escondido");
  rascunhoQuiz = {
    perguntas: [criarPerguntaVazia()],
    indiceAtual: 0,
  };
  renderizarEtapaCriador();
  mostrarTela("criar");
}

async function salvarNovoQuiz() {
  sincronizarPerguntaAtualDoDom();

  const titulo = inputTituloNovoQuiz.value.trim();
  if (!titulo) {
    alert("Coloque um título para o seu quiz!");
    inputTituloNovoQuiz.focus();
    return;
  }

  const perguntasPayload = [];

  for (let i = 0; i < rascunhoQuiz.perguntas.length; i++) {
    const p = rascunhoQuiz.perguntas[i];
    const enunciado = p.enunciado.trim();
    if (!enunciado) {
      alert(`Preencha o enunciado da pergunta ${i + 1}.`);
      rascunhoQuiz.indiceAtual = i;
      renderizarEtapaCriador();
      return;
    }

    const opcoesLimpa = p.opcoes
      .map((o) => ({
        texto: o.texto.trim(),
        imagem_url: o.imagem_url.trim(),
        eh_correta: Boolean(o.eh_correta),
      }))
      .filter((o) => o.texto || o.imagem_url);

    if (opcoesLimpa.length < 2) {
      alert(`A pergunta ${i + 1} precisa de pelo menos 2 opções preenchidas.`);
      rascunhoQuiz.indiceAtual = i;
      renderizarEtapaCriador();
      return;
    }

    if (!opcoesLimpa.some((o) => o.eh_correta)) {
      opcoesLimpa[0].eh_correta = true;
    }

    perguntasPayload.push({ enunciado, opcoes: opcoesLimpa });
  }

  btnSalvarQuiz.disabled = true;

  try {
    const { data, error } = await supabaseClient.rpc("criar_quiz_completo", {
      p_titulo: titulo,
      p_perguntas: perguntasPayload,
    });

    if (error) throw error;

    const urlBase = `${window.location.origin}${window.location.pathname}`;
    const linkFinal = `${urlBase}?quiz=${encodeURIComponent(data.slug)}`;
    const msgWhats = encodeURIComponent(
      `Bora jogar o "${titulo}"? Tenta fazer mais pontos que eu: ${linkFinal}`,
    );

    inputLinkGerado.value = linkFinal;
    if (btnAbrirQuizCriado) btnAbrirQuizCriado.href = linkFinal;
    if (btnWhatsappLink)
      btnWhatsappLink.href = `https://wa.me/?text=${msgWhats}`;
    boxLinkCriado.classList.remove("escondido");
  } catch (err) {
    console.error(err);
    alert(
      "Erro ao criar quiz. Verifique se rodou o SQL atualizado no Supabase.",
    );
  } finally {
    btnSalvarQuiz.disabled = false;
  }
}

/* ===== Eventos ===== */
if (btnMute) {
  btnMute.addEventListener("click", () => {
    audioQuiz.muted = !audioQuiz.muted;
    atualizarBotaoMute();
  });
}

if (btnPergAnterior) {
  btnPergAnterior.addEventListener("click", () => {
    sincronizarPerguntaAtualDoDom();
    if (rascunhoQuiz.indiceAtual > 0) {
      rascunhoQuiz.indiceAtual -= 1;
      renderizarEtapaCriador();
    }
  });
}

if (btnPergProxima) {
  btnPergProxima.addEventListener("click", () => {
    sincronizarPerguntaAtualDoDom();
    if (rascunhoQuiz.indiceAtual < rascunhoQuiz.perguntas.length - 1) {
      rascunhoQuiz.indiceAtual += 1;
      renderizarEtapaCriador();
    }
  });
}

if (btnAddPergunta) {
  btnAddPergunta.addEventListener("click", (e) => {
    e.preventDefault();
    const agora = Date.now();
    if (agora - ultimoCliqueAddPergunta < 200) return;
    ultimoCliqueAddPergunta = agora;

    sincronizarPerguntaAtualDoDom();
    rascunhoQuiz.perguntas.push(criarPerguntaVazia());
    rascunhoQuiz.indiceAtual = rascunhoQuiz.perguntas.length - 1;
    renderizarEtapaCriador();
  });
}

if (btnIniciar) {
  btnIniciar.addEventListener("click", async () => {
    const nome = inputNome.value.trim();
    if (!nome || !estado.quizAtual) {
      inputNome.focus();
      return;
    }

    btnIniciar.disabled = true;

    try {
      const registroExistente = lerRegistroDispositivo(estado.quizAtual);
      if (registroExistente) {
        estado.jogadorId = registroExistente.jogadorId;
        estado.nomeJogador = registroExistente.nomeJogador || nome;
        estado.pontuacao = registroExistente.pontuacao ?? 0;
        await carregarEExibirRanking();
        btnIniciar.disabled = false;
        return;
      }

      const [jogadorId, perguntas] = await Promise.all([
        supabaseClient
          .rpc("iniciar_quiz", { p_nome: nome, p_quiz_id: estado.quizAtual.id })
          .then(({ data, error }) => {
            if (error) throw error;
            return data;
          }),
        carregarPerguntas(estado.quizAtual.id),
      ]);

      if (!perguntas.length) {
        alert("Nenhuma pergunta cadastrada para este quiz ainda.");
        btnIniciar.disabled = false;
        return;
      }

      estado.jogadorId = jogadorId;
      estado.nomeJogador = nome;
      estado.perguntas = embaralharArray(perguntas);
      estado.indiceAtual = 0;
      estado.opcaoSelecionadaId = null;
      estado.pontuacao = 0;
      estado.respondida = false;

      iniciarPlaylistQuiz();
      renderizarPergunta();
    } catch (err) {
      console.error(err);
      alert("Erro ao iniciar o quiz. Confira o Console (F12).");
      btnIniciar.disabled = false;
    }
  });
}

if (btnConfirmar) btnConfirmar.addEventListener("click", confirmarResposta);

function limparRegistroDispositivo(quiz) {
  try {
    localStorage.removeItem(obterChaveDispositivoQuiz(quiz));
  } catch (err) {
    console.warn("Não foi possível limpar o localStorage:", err);
  }
}

if (btnJogarNovamente) {
  btnJogarNovamente.addEventListener("click", () => {
    
    limparRegistroDispositivo(estado.quizAtual);
    inputNome.value = "";
    btnIniciar.disabled = false;
    pararMusicaQuiz();
    mostrarTela("nome");
  });
}

if (btnAbrirCriador) btnAbrirCriador.addEventListener("click", abrirCriador);
if (btnVoltarRanking)
  btnVoltarRanking.addEventListener("click", () => mostrarTela("ranking"));
if (btnSalvarQuiz) btnSalvarQuiz.addEventListener("click", salvarNovoQuiz);

if (btnCopiarLink) {
  btnCopiarLink.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(inputLinkGerado.value);
      btnCopiarLink.textContent = "Copiado!";
      setTimeout(() => (btnCopiarLink.textContent = "Copiar"), 1500);
    } catch {
      inputLinkGerado.select();
    }
  });
}

if (btnWhatsappLink) {
  btnWhatsappLink.addEventListener("click", () => {
    const titulo = inputTituloNovoQuiz.value.trim() || "meu quiz";
    const linkFinal = inputLinkGerado.value;
    const msgWhats = encodeURIComponent(
      `Bora jogar o "${titulo}"? Tenta fazer mais pontos que eu: ${linkFinal}`,
    );
    btnWhatsappLink.href = `https://wa.me/?text=${msgWhats}`;
  });
}

carregarQuizDaUrl().catch((err) => {
  console.error("Erro ao carregar quiz:", err);
});