// Coloque aqui o número de WhatsApp do Ateliê (com DDI 55 + DDD)
const TELEFONE_ATELIE = "5512974118616";

// Função para abrir o WhatsApp com mensagem pronta
function encomendar(nomeProduto) {
  const mensagem = `Olá! Vi a peça "${nomeProduto}" no catálogo do Ateliê Conchas e gostaria de saber mais sobre valores e prazos.`;
  const url = `https://wa.me/${TELEFONE_ATELIE}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}

// Lógica dos botões de filtro por categoria
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cardsProduto = document.querySelectorAll(".produto-card");

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    // Atualiza botão ativo
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    const categoriaSelecionada = botao.getAttribute("data-categoria");

    cardsProduto.forEach(card => {
      const categoriaCard = card.getAttribute("data-categoria");
      if (categoriaSelecionada === "todos" || categoriaSelecionada === categoriaCard) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});