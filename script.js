const audio = document.getElementById('audioPlayer');
const playBtn = document.querySelector('.play');
const progress = document.getElementById('progress');

// segurança (evita erro se algo não existir)
if (!audio || !playBtn || !progress) {
  console.error('Erro: elementos não encontrados');
}

let tocando = false;

// PLAY / PAUSE
playBtn.addEventListener('click', () => {
  if (!audio.src) return;

  if (tocando) {
    audio.pause();
    playBtn.textContent = '▶';
  } else {
    audio.play().catch(() => {
      alert('Clique novamente para tocar a música');
    });
    playBtn.textContent = '⏸';
  }

  tocando = !tocando;
});

// TROCAR MÚSICA
function trocarMusica(src, nome, artista) {
  if (!src) return;

  audio.src = src;

  audio.play().then(() => {
    playBtn.textContent = '⏸';
    tocando = true;
  }).catch(() => {
    alert('Erro ao carregar a música');
  });

  document.querySelector('.player-left p').textContent = nome;
  document.querySelector('.player-left span').textContent = artista;
}

// QUANDO TERMINA
audio.addEventListener('ended', () => {
  playBtn.textContent = '▶';
  tocando = false;
});

// PROGRESSO AUTOMÁTICO
audio.addEventListener('timeupdate', () => {
  if (audio.duration && !isNaN(audio.duration)) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// MOVER BARRA
progress.addEventListener('input', () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

// ERRO DE ÁUDIO
audio.addEventListener('error', () => {
  alert('Erro ao carregar o arquivo de áudio');
});