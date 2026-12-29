// ---------- 1. Dados ----------
// O catálogo (produtos, preços, fotos, WhatsApp...) fica em js/catalogo.js.
//
// API_URL: endereço do servidor. Se estiver preenchido, o site pede o catálogo novo em
//   GET <API_URL>/catalogo   e, se não conseguir, usa o que está dentro do arquivo.
const API_URL = "";
const TITULO_SITE = "Manuela Encanto";

let catalogo = CATALOGO;


// ---------- 2. Elementos da página e estado ----------
const listaView = document.getElementById("vista-lista");
const produtoView = document.getElementById("vista-produto");
const grade = document.getElementById("grade");
const filtros = document.getElementById("filtros");
const linkRodape = document.getElementById("whatsapp-rodape");

let categoriaAtual = "Todos";
let produtoAberto = null;    // produto que está na página
let opcaoEscolhida = null;   // número da opção marcada (0, 1, 2...)
let posicaoLista = 0;        // onde a lista estava rolada, para voltar no mesmo lugar


// ---------- 3. Funções ----------

// Protege os textos do catálogo antes de colocá-los na página
function esc(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// Monta o link do WhatsApp com uma mensagem pronta
function linkWhatsApp(mensagem) {
  const numero = String(catalogo.loja.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

// Texto da opção no pedido. {preco} vira o preço da opção e {extra} vira a linha pequena,
// então ao mudar o preço no painel a mensagem do WhatsApp muda junto.
function textoOpcao(opcao) {
  return String(opcao.mensagem || opcao.rotulo || "")
    .replace(/\{preco\}/g, opcao.detalhe || "")
    .replace(/\{extra\}/g, opcao.extra || "");
}

function listaFotos(produto) {
  return Array.isArray(produto.fotos) ? produto.fotos : [];
}

// Produto sem fotos ainda mostra 1 espaço com o emoji
function totalFotos(produto) {
  return Math.max(1, listaFotos(produto).length);
}

// Área da foto: mostra o emoji e, por cima, a foto (se ela existir)
function areaFoto(produto, indice, classe = "") {
  const foto = listaFotos(produto)[indice];
  return `
    <div class="foto ${classe}" style="background:${esc(produto.cor || "#eeeeee")}">
      <span aria-hidden="true">${esc(produto.emoji)}</span>
      ${foto ? `<img src="${esc(foto)}" alt="${esc(produto.nome)}, foto ${indice + 1}" loading="lazy">` : ""}
    </div>`;
}

// Desenha os cartões da lista (todos ou só de uma categoria)
function mostrarProdutos() {
  const lista = categoriaAtual === "Todos"
    ? catalogo.produtos
    : catalogo.produtos.filter((p) => p.categoria === categoriaAtual);

  if (!lista.length) {
    grade.innerHTML = `<p>Nenhum produto por aqui ainda.</p>`;
    return;
  }

  grade.innerHTML = lista.map((p) => `
    <a class="produto" href="#produto/${esc(p.id)}">
      ${areaFoto(p, 0, "imagem")}
      <div class="info">
        <h3>${esc(p.nome)}</h3>
        <p class="descricao">${esc(p.descricao)}</p>
        ${p.preco ? `<p class="preco">${esc(p.preco)}</p>` : ""}
        <p class="chamar">Ver produto →</p>
      </div>
    </a>
  `).join("");
}

// Cria os botões de categoria
function criarFiltros() {
  const categorias = ["Todos", ...new Set(catalogo.produtos.map((p) => p.categoria).filter(Boolean))];
  if (!categorias.includes(categoriaAtual)) categoriaAtual = "Todos";

  // Com uma categoria só, os botões de filtro não são necessários
  filtros.hidden = categorias.length <= 2;
  filtros.innerHTML = categorias.map((c) =>
    `<button class="filtro" type="button" aria-pressed="${c === categoriaAtual}">${esc(c)}</button>`
  ).join("");
}

// Coloca no site os textos e produtos do catálogo
function aplicarCatalogo() {
  document.getElementById("hero-titulo").textContent = catalogo.loja.titulo || "";
  document.getElementById("hero-texto").textContent = catalogo.loja.texto || "";
  linkRodape.href = linkWhatsApp("Olá! Vim pelo site e gostaria de fazer um pedido.");
  criarFiltros();
  mostrarProdutos();
}

// ----- Galeria (fotos que passam de lado) -----

function fotoAtual() {
  const slides = document.getElementById("slides");
  return slides && slides.clientWidth ? Math.round(slides.scrollLeft / slides.clientWidth) : 0;
}

// Marca a bolinha e a miniatura da foto que está na tela
function marcarFotoAtual() {
  const atual = fotoAtual();
  produtoView.querySelectorAll(".bolinha, .miniatura").forEach((el) =>
    el.setAttribute("aria-current", String(Number(el.dataset.n) === atual))
  );
}

function irParaFoto(indice) {
  const slides = document.getElementById("slides");
  slides.scrollTo({ left: indice * slides.clientWidth, behavior: "smooth" });
}

// ----- Página do produto -----

// Monta a página inteira do produto
function mostrarProduto(produto) {
  produtoAberto = produto;
  opcaoEscolhida = null;

  const total = totalFotos(produto);
  let slides = "";
  let pontos = "";
  let miniaturas = "";
  for (let n = 0; n < total; n++) {
    slides += `<div class="slide">${areaFoto(produto, n)}</div>`;
    pontos += `<button class="bolinha" type="button" data-n="${n}" aria-label="Ir para a foto ${n + 1}"></button>`;
    miniaturas += `<button class="miniatura" type="button" data-n="${n}" aria-label="Ver a foto ${n + 1}">${areaFoto(produto, n)}</button>`;
  }
  const varias = total > 1;

  const incluso = (produto.incluso && produto.incluso.length) ? `
    <div class="incluso">
      <h2 class="secao-titulo">O que está incluso</h2>
      <ul>${produto.incluso.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </div>` : "";

  const opcoesLista = produto.opcoes || [];
  const temOpcoes = opcoesLista.length > 0;
  const tituloOpcoes = produto.tituloOpcoes || "Escolha uma opção";

  const comparativo = (produto.comparativo && temOpcoes) ? `
    <div class="incluso">
      <h2 class="secao-titulo">${esc(produto.comparativo)}</h2>
      ${opcoesLista.map((o) => `
        <div class="kit">
          <h3>${esc(o.rotulo)}${o.detalhe ? ` · ${esc(o.detalhe)}` : ""}${o.extra ? ` <small>(${esc(o.extra)})</small>` : ""}</h3>
          ${(o.itens && o.itens.length) ? `<ul>${o.itens.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>`).join("")}
    </div>` : "";

  const opcoes = temOpcoes ? `
    <h2 class="secao-titulo">${esc(tituloOpcoes)}</h2>
    <div class="opcoes" role="group" aria-label="${esc(tituloOpcoes)}">
      ${opcoesLista.map((o, i) => `
        <button class="opcao" type="button" data-i="${i}" aria-pressed="false">
          <span class="opcao-nome">${esc(o.rotulo)}</span>
          ${o.detalhe ? `<span class="opcao-detalhe">${esc(o.detalhe)}</span>` : ""}
          ${o.extra ? `<span class="opcao-extra">${esc(o.extra)}</span>` : ""}
          ${o.destaque ? `<span class="opcao-tag">${esc(o.destaque)}</span>` : ""}
        </button>`).join("")}
    </div>` : "";

  const campos = (produto.campos || []).map((c, i) => c.tipo === "marcar" ? `
    <label class="marcar">
      <input class="campo-entrada" data-i="${i}" type="checkbox">
      <span>${esc(c.rotulo)}</span>
    </label>` : `
    <label class="campo">
      <span class="secao-titulo" style="display:block">${esc(c.rotulo)}</span>
      <input class="campo-entrada" data-i="${i}" type="text" maxlength="80" autocomplete="off" placeholder="${esc(c.exemplo || "")}">
      ${c.dica ? `<small>${esc(c.dica)}</small>` : ""}
    </label>`).join("");

  const href = temOpcoes ? "#" : linkWhatsApp(`Olá! Quero encomendar ${produto.pedido || produto.nome}.`);
  const textoBotao = temOpcoes ? "Fazer pedido" : "Falar com a vendedora";

  produtoView.innerHTML = `
    <div class="pagina">
      <a class="voltar" href="#produtos">← Voltar aos produtos</a>

      <div class="produto-grade">

        <section class="galeria" aria-label="Fotos do produto">
          <div class="carrossel" style="--proporcao:${esc(produto.proporcao || "1")}">
            <div class="slides" id="slides" tabindex="0">${slides}</div>
            ${varias ? `
              <button class="seta anterior" id="anterior" type="button" aria-label="Foto anterior">‹</button>
              <button class="seta proxima" id="proxima" type="button" aria-label="Próxima foto">›</button>` : ""}
          </div>
          ${varias ? `<div class="bolinhas">${pontos}</div>` : ""}
          ${varias ? `<div class="miniaturas">${miniaturas}</div>` : ""}
        </section>

        <section class="detalhes">
          <p class="produto-categoria">${esc(produto.categoria)}</p>
          <h1 class="produto-titulo">${esc(produto.nome)}</h1>
          ${produto.preco ? `<p class="produto-preco" id="produto-preco">${esc(produto.preco)}</p>` : ""}
          <p class="produto-descricao">${esc(produto.descricao)}</p>
          ${incluso}
          ${comparativo}
          ${opcoes}
          ${campos}
          <p class="nota">O pedido é feito pelo WhatsApp, direto com a vendedora.</p>
          <div class="barra-pedido">
            <p class="aviso" id="aviso" role="status" hidden></p>
            <a class="botao-pedido" id="botao-pedido" href="${esc(href)}" target="_blank" rel="noopener">${textoBotao}</a>
          </div>
        </section>

      </div>
    </div>`;

  document.title = `${produto.nome} · ${TITULO_SITE}`;
  listaView.hidden = true;
  produtoView.hidden = false;
  window.scrollTo(0, 0);
  marcarFotoAtual();
}

// Volta para a lista (no mesmo lugar em que ela estava)
function mostrarLista(ancora) {
  const voltando = !produtoView.hidden;

  document.title = TITULO_SITE;
  produtoView.hidden = true;
  produtoView.innerHTML = "";
  produtoAberto = null;
  listaView.hidden = false;

  if (voltando) {
    window.scrollTo(0, posicaoLista);
  } else if (ancora && document.getElementById(ancora)) {
    document.getElementById(ancora).scrollIntoView();
  }
}

// Escolhe a tela pelo endereço: "#produto/caderno" abre a página do caderno
function rotear() {
  const hash = decodeURIComponent(location.hash.slice(1));
  const [rota, id] = hash.split("/");
  const produto = rota === "produto" ? catalogo.produtos.find((p) => p.id === id) : null;

  if (produto) {
    mostrarProduto(produto);
  } else {
    mostrarLista(hash);
  }
}

// Monta a mensagem e o link do pedido (opção marcada + respostas das perguntas)
function atualizarLinkPedido() {
  if (!produtoAberto || !produtoAberto.opcoes || opcaoEscolhida === null) return;

  const opcao = produtoAberto.opcoes[opcaoEscolhida];
  let mensagem = `Olá! Quero ${textoOpcao(opcao)}.`;
  (produtoAberto.campos || []).forEach((c, i) => {
    const entrada = produtoView.querySelector(`.campo-entrada[data-i="${i}"]`);
    if (c.tipo === "marcar") {
      if (entrada.checked) mensagem += ` ${c.prefixo}: ${c.valor}.`;
    } else {
      mensagem += ` ${c.prefixo}: ${entrada.value.trim() || "vou enviar pelo WhatsApp"}.`;
    }
  });
  document.getElementById("botao-pedido").href = linkWhatsApp(mensagem);
}

// Se existir um servidor (API_URL), pede o catálogo mais novo. Sem internet, segue com o do arquivo.
async function buscarCatalogoDoServidor() {
  if (!API_URL) return;
  try {
    const controle = new AbortController();
    const prazo = setTimeout(() => controle.abort(), 6000);
    const resposta = await fetch(API_URL.replace(/\/$/, "") + "/catalogo", { signal: controle.signal, cache: "no-store" });
    clearTimeout(prazo);
    if (!resposta.ok) return;

    const novo = await resposta.json();
    if (!novo || !Array.isArray(novo.produtos) || !novo.loja) return;

    catalogo = novo;
    aplicarCatalogo();
    if (!produtoView.hidden) rotear();
  } catch (erro) {
    /* sem internet ou servidor fora do ar: continua com o catálogo do arquivo */
  }
}


// ---------- 4. Cliques ----------

// Filtros de categoria
filtros.addEventListener("click", (e) => {
  const botao = e.target.closest(".filtro");
  if (!botao) return;
  categoriaAtual = botao.textContent;
  criarFiltros();
  mostrarProdutos();
});

// Guarda onde a lista estava antes de abrir um produto
grade.addEventListener("click", () => {
  posicaoLista = window.scrollY;
});

// Tudo o que acontece dentro da página do produto
produtoView.addEventListener("click", (e) => {
  const aviso = document.getElementById("aviso");

  // Bolinhas e miniaturas: vão direto para aquela foto
  const atalho = e.target.closest(".bolinha, .miniatura");
  if (atalho) {
    irParaFoto(Number(atalho.dataset.n));
    return;
  }

  // Setas (dão a volta: depois da última vem a primeira)
  if (e.target.closest("#anterior")) {
    irParaFoto(fotoAtual() === 0 ? totalFotos(produtoAberto) - 1 : fotoAtual() - 1);
    return;
  }
  if (e.target.closest("#proxima")) {
    irParaFoto(fotoAtual() >= totalFotos(produtoAberto) - 1 ? 0 : fotoAtual() + 1);
    return;
  }

  // Marcar uma opção: só fica marcada, não leva a lugar nenhum
  const opcao = e.target.closest(".opcao");
  if (opcao) {
    produtoView.querySelectorAll(".opcao").forEach((b) => b.setAttribute("aria-pressed", "false"));
    opcao.setAttribute("aria-pressed", "true");
    aviso.hidden = true;

    opcaoEscolhida = Number(opcao.dataset.i);
    const escolhida = produtoAberto.opcoes[opcaoEscolhida];

    // O preço no topo passa a mostrar a opção marcada
    const preco = document.getElementById("produto-preco");
    if (preco && escolhida.detalhe) {
      preco.textContent = `${escolhida.detalhe} · ${escolhida.rotulo}`;
    }
    atualizarLinkPedido();
    return;
  }

  // "Fazer pedido": confere se falta alguma coisa antes de abrir o WhatsApp
  if (e.target.closest("#botao-pedido") && produtoAberto.opcoes && produtoAberto.opcoes.length) {
    if (opcaoEscolhida === null) {
      e.preventDefault();
      aviso.textContent = "Escolha uma opção: " + produtoAberto.opcoes.map((o) => o.rotulo).join(", ") + ".";
      aviso.hidden = false;
      return;
    }

    const campos = produtoAberto.campos || [];
    for (let i = 0; i < campos.length; i++) {
      const campoTexto = produtoView.querySelector(`.campo-entrada[data-i="${i}"]`);
      if (campos[i].obrigatorio && !campoTexto.value.trim()) {
        e.preventDefault();
        aviso.textContent = campos[i].aviso || "Preencha este campo.";
        aviso.hidden = false;
        campoTexto.scrollIntoView({ block: "center", behavior: "smooth" });
        campoTexto.focus({ preventScroll: true });
        return;
      }
    }

    atualizarLinkPedido();
  }
});

// Digitar uma resposta atualiza a mensagem do pedido
produtoView.addEventListener("input", (e) => {
  if (!e.target.classList.contains("campo-entrada")) return;
  document.getElementById("aviso").hidden = true;
  atualizarLinkPedido();
});

// Deslizar as fotos para o lado muda a bolinha marcada
produtoView.addEventListener("scroll", (e) => {
  if (e.target.id === "slides") marcarFotoAtual();
}, true);

// Trocou o endereço (clicou num produto, em Voltar, ou usou o botão voltar do celular)
window.addEventListener("hashchange", rotear);


// ---------- 5. Abertura (logo grande que voa até o topo) ----------
const MOSTRAR_ABERTURA = true;   // mude para false para desligar a abertura
const TEMPO_PARADA = 2800;       // milissegundos até a logo começar a se mover
const TEMPO_VOO = 1100;          // milissegundos que a logo leva para chegar ao topo

// Tira a abertura da tela e libera o site
function encerrarAbertura() {
  document.documentElement.classList.remove("abrindo");
  document.documentElement.style.overflow = "";
  const fundo = document.getElementById("abertura");
  const logo = document.getElementById("abertura-logo");
  if (fundo) fundo.remove();
  if (logo) logo.remove();
}

async function iniciarAbertura() {
  const fundo = document.getElementById("abertura");
  const logo = document.getElementById("abertura-logo");
  const logoReal = document.querySelector(".hero-logo");

  // Sem abertura se: está desligada, a pessoa prefere menos movimento, é a prévia do painel,
  // ou a página abriu direto num produto (a logo do topo não está na tela)
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!MOSTRAR_ABERTURA || semMovimento || window.name === "previa" || !logoReal.offsetParent) {
    encerrarAbertura();
    return;
  }

  try { await logoReal.decode(); } catch (erro) { /* segue mesmo assim */ }

  window.scrollTo(0, 0);
  document.documentElement.style.overflow = "hidden";

  // 1) A logo aparece grande, no centro da tela
  const proporcao = (logoReal.naturalHeight || 1) / (logoReal.naturalWidth || 1);
  const largura = Math.min(window.innerWidth * 0.7, 380);
  const altura = largura * proporcao;
  const x0 = (window.innerWidth - largura) / 2;
  const y0 = (window.innerHeight - altura) / 2;

  logo.src = logoReal.src;
  Object.assign(logo.style, {
    left: x0 + "px", top: y0 + "px", width: largura + "px", height: altura + "px"
  });
  const entrada = logo.animate(
    [{ opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "scale(1)" }],
    { duration: 900, easing: "ease-out", fill: "forwards" }
  );

  // 2) Depois de alguns segundos, ela voa até o lugar da logo do topo
  let voando = false;
  function voar() {
    if (voando) return;
    voando = true;

    logo.style.opacity = "1";
    entrada.cancel();

    // Lugar de destino: onde a logo do topo está agora
    const destino = logoReal.getBoundingClientRect();
    Object.assign(logo.style, {
      left: destino.left + "px", top: destino.top + "px",
      width: destino.width + "px", height: destino.height + "px",
      transformOrigin: "0 0"
    });

    const escala = largura / destino.width;
    const voo = logo.animate(
      [
        { transform: `translate(${x0 - destino.left}px, ${y0 - destino.top}px) scale(${escala})` },
        { transform: "translate(0px, 0px) scale(1)" }
      ],
      { duration: TEMPO_VOO, easing: "cubic-bezier(0.65, 0, 0.25, 1)", fill: "forwards" }
    );

    // O fundo some devagar e o site aparece por baixo
    fundo.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: TEMPO_VOO * 0.8, delay: TEMPO_VOO * 0.1, easing: "ease-in", fill: "forwards"
    });

    voo.onfinish = encerrarAbertura;
  }

  setTimeout(voar, TEMPO_PARADA);

  // Tocar na tela pula a espera
  fundo.addEventListener("click", voar);
  logo.addEventListener("click", voar);
}


// ---------- 6. Início ----------
aplicarCatalogo();
rotear();
iniciarAbertura().catch(encerrarAbertura);
buscarCatalogoDoServidor();
