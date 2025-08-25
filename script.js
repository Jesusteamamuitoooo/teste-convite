// === Abertura do envelope ===
const envelope = document.getElementById('envelope');
const letter   = document.getElementById('letter');
const musicEl  = document.getElementById('bgMusic');
const toggleBtn = document.getElementById('toggleMusic');
const contador = document.getElementById('contador');

function abrirEnvelope() {
  if (envelope.classList.contains('open')) return;

  envelope.classList.add('open');

  // toca música (autoplay só funciona após interação)
  musicEl.play().catch(() => { /* silencioso se falhar */ });

  // confete
  soltaConfete(120);

  // rola carta para o centro (ajuda no mobile)
  setTimeout(() => {
    letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 700);

  // inicia contador
  iniciaContagem();
}

// clique e teclado (acessível)
envelope.addEventListener('click', abrirEnvelope);
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    abrirEnvelope();
  }
});

// === Música (toggle) ===
toggleBtn.addEventListener('click', () => {
  if (musicEl.paused) {
    musicEl.play();
    toggleBtn.textContent = '🔇 Pausar música';
  } else {
    musicEl.pause();
    toggleBtn.textContent = '🎵 Tocar música';
  }
});

// === Confete simples ===
function soltaConfete(qtd = 80) {
  for (let i = 0; i < qtd; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.animationDuration = (2 + Math.random() * 3) + 's';
    c.style.setProperty('--hue', Math.floor(Math.random() * 360));
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

// === Contagem regressiva ===
function iniciaContagem() {
  // 25 Dez 2025 20:00 (hora local do navegador)
  const alvo = new Date('2025-12-25T20:00:00').getTime();

  const t = setInterval(() => {
    const agora = Date.now();
    const dist = alvo - agora;

    if (dist <= 0) {
      clearInterval(t);
      contador.textContent = '🎉 O grande dia chegou!';
      return;
    }

    const d = Math.floor(dist / (1000 * 60 * 60 * 24));
    const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((dist % (1000 * 60)) / 1000);

    contador.textContent = `⏳ Faltam ${d}d ${h}h ${m}m ${s}s`;
  }, 1000);
}