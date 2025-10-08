const messages = [
  "oiiii benzinho , aqui esta mais uma surpresinha pra voçeeee 💖",
  "novamente é simples massss , foi feito com muito carinhoooo💓✨",
  "fiz pra te dizer , que seu sorriso é radiante e seus olhos sao MAGNIFICOSSS ☀️",
  "a unica palavra que realmente te define sem duvidas é PERFEIÇÃOOOOO 💕",
  "Não se esqueça , voçe é a flor que deixa meus dias mais lindos... 🌼",
  "e não é só issoooo.....",
  "tenho que te dizer tambem, que a vida é mais colorida com voçe juntooooo 💓💓💓",
  "enfiiim , era issoooo... 💓",
  "não disperdice essa PERFEIÇÃO que voce tem , voçe é e sempre sera INCRIVELLLL meu bemm💓💓💓💓"
];

const button = document.getElementById("bloomButton");
const messageSpan = document.getElementById("typed-message");
const flowerArea = document.getElementById("flower-area");
const confettiCanvas = document.getElementById("confetti");
const heartsBg = document.getElementById("hearts-bg");

let messageIndex = 0;

// Gerar corações no fundo
function createBackgroundHearts() {
  const colors = ["❤️", "💖", "💗", "💘", "💓", "💞", "💕"];
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = colors[Math.floor(Math.random() * colors.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heartsBg.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
  }, 400);
}
createBackgroundHearts();

// Clique do botão
button.addEventListener("click", () => {
  if (messageIndex < messages.length) {
    typeMessage(messages[messageIndex]);
    createFlower();
    messageIndex++;

    if (messageIndex === messages.length) {
      button.textContent = "🌈 Finalizar 🌈";
    } else {
      button.textContent = "Próxima mensagem 🌸";
    }
  } else {
    button.disabled = true;
    button.textContent = "✨💓 Obrigado por ler até aqui minha princesaaa 💓✨";
    startConfetti();
  }
});

// Função de digitação animada
function typeMessage(text) {
  messageSpan.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    messageSpan.textContent += text[i];
    i++;
    if (i === text.length) clearInterval(interval);
  }, 25);
}

// Criar flor animada
function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");
  const emojis = ["🌸", "🌷", "🌼", "🌻", "💮"];
  flower.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  flower.style.left = Math.random() * 90 + "%";
  flower.style.top = Math.random() * 70 + "%";
  document.body.appendChild(flower);
  setTimeout(() => flower.remove(), 4000);
}

// Confete final
function startConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;

  const confettiPieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    size: Math.random() * 6 + 2,
    color: `hsl(${Math.random() * 360}, 100%, 70%)`,
    speed: Math.random() * 3 + 2,
    tilt: Math.random() * 10 - 5
  }));

  function update() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach(p => {
      p.y += p.speed;
      p.x += Math.sin(p.tilt);
      if (p.y > confettiCanvas.height) p.y = -10;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(update);
  }
  update();
}
