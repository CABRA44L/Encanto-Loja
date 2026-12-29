// Clique no catálogo de etiquetas para ver em tamanho grande (clique de novo ou Esc para fechar)
document.getElementById("vista-produto").addEventListener("click", (e) => {
  if (!e.target.matches('img[src*="catalogo-etiquetas"]')) return;
  const janela = document.createElement("dialog");
  janela.className = "ampliado";
  janela.innerHTML = `<img src="${e.target.getAttribute("src")}" alt="Temas de etiquetas">`;
  janela.addEventListener("click", () => janela.close());
  janela.addEventListener("close", () => janela.remove());
  document.body.appendChild(janela);
  janela.showModal();
});
