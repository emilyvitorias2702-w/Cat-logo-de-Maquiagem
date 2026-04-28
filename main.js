
function verProduto() {
 
let produto = document.getElementById("produto").value;
let nome = document.getElementById("nome");
let descricao = document.getElementById("descricao");
let preco = document.getElementById("preco");
let imagem = document.getElementById("status");
 
if (produto == "") {
    alert("Por favor, selecione um produto.");
    return;
}

  
    switch (produto) {
      case "base":
        nome.innerText = "Base";
        descricao.innerText = "Uniformiza o tom da pele.";
        preco.innerText = "R$ 280,00";
        imagem.src = "Base.jpg";
        break;

      case "batom":
        nome.innerText = "Batom";
        descricao.innerText = "Dá cor e destaque aos lábios.";
        preco.innerText = "R$ 300,00";
        imagem.src = "Batom.webp";
        break;

      case "rimel":
        nome.innerText = "Rímel";
        descricao.innerText = "Realça os cílios, dando volume e definição.";
        preco.innerText = "R$ 150,00";
        imagem.src = "rimel.webp";
        break;

      case "blush":
        nome.innerText = "Blush";
        descricao.innerText = "Adiciona cor às bochechas.";
        preco.innerText = "R$ 120,00";
        imagem.src = "blush.jpeg";
        break;

      case "corretivo":
        nome.innerText = "Corretivo";
        descricao.innerText = "Cobre imperfeições e olheiras.";
        preco.innerText = "R$ 100,00";
        imagem.src = "corretivo.jpg";
        break;

      case "po":
        nome.innerText = "Pó Compacto";
        descricao.innerText = "Controla a oleosidade da pele.";
        preco.innerText = "R$ 160,00";
        imagem.src = "po compacto.webp";
        break;

      case "delineador":
        nome.innerText = "Delineador";
        descricao.innerText = "Define o contorno dos olhos.";
        preco.innerText = "R$ 90,00";
        imagem.src = "delineador.webp";
        break;

      case "iluminador":
        nome.innerText = "Iluminador";
        descricao.innerText = "Realça pontos do rosto.";
        preco.innerText = "R$ 55,00";
        imagem.src = "iluminador.jpg";
        break;
    }
  }

  function limpar() {
    document.getElementById("produto").value = "";
    document.getElementById("nome").innerText = "";
    document.getElementById("descricao").innerText = "";
    document.getElementById("preco").innerText = "";
    document.getElementById("status").src = "catalogo.png";
  }
       
