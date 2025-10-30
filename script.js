const storyElement = document.getElementById("story");
const choicesElement = document.getElementById("choices");

const cenas = {
  inicio: {
    texto: "Você acorda em uma floresta escura. Há um caminho à esquerda e outro à direita.",
    escolhas: [
      { texto: "Seguir pela esquerda 🌿", proxima: "esquerda" },
      { texto: "Seguir pela direita 🌲", proxima: "direita" }
    ]
  },
  esquerda: {
    texto: "Você encontra um rio brilhante. Há uma ponte velha e uma trilha pela margem.",
    escolhas: [
      { texto: "Cruzar a ponte 🌉", proxima: "ponte" },
      { texto: "Seguir pela margem 🏞️", proxima: "margem" }
    ]
  },
  direita: {
    texto: "Um lobo aparece no caminho! Você pode fugir ou tentar se esconder.",
    escolhas: [
      { texto: "Fugir 🏃", proxima: "fugir" },
      { texto: "Esconder-se 🌳", proxima: "esconder" },
      { texto: "Lutar contra o Lobo 👊", proxima: "lutar" }
    ]
  },
  ponte: {
    texto: "A ponte quebra e você cai na água, mas sobrevive. Parabéns, você achou um novo caminho!",
    escolhas: [{ texto: "Recomeçar 🔁", proxima: "inicio" }]
  },
  margem: {
    texto: "Você segue o rio e encontra uma vila segura. Você venceu! 🏡",
    escolhas: [{ texto: "Jogar de novo 🎮", proxima: "inicio" }]
  },
  fugir: {
    texto: "O lobo te persegue e você tropeça. Game Over! 🐺",
    escolhas: [{ texto: "Tentar novamente 🔁", proxima: "inicio" }]
  },
  esconder: {
    texto: "Você se esconde com sucesso e encontra um mapa misterioso. Nova aventura começa! 🗺️",
    escolhas: [{ texto: "Recomeçar 🔁", proxima: "inicio" }]
  },
  lutar: {
    texto: "Você vence, mas saiu sangrando",
    escolhas: [{ texto: "Recomeçar 🔁", proxima: "inicio" }]
  }
};

function mostrarCena(nomeCena) {
  const cena = cenas[nomeCena];
  storyElement.textContent = cena.texto;
  choicesElement.innerHTML = "";

  cena.escolhas.forEach(escolha => {
    const botao = document.createElement("button");
    botao.textContent = escolha.texto;
    botao.addEventListener("click", () => mostrarCena(escolha.proxima));
    choicesElement.appendChild(botao);
  });
}

mostrarCena("inicio");