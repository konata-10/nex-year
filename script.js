const intro = document.getElementById('intro');
const envelope = document.getElementById('envelope');
const openButton = document.getElementById('openEnvelope');
const letterScreen = document.getElementById('letterScreen');
const pdf = document.getElementById('letterPdf');
const closeButton = document.getElementById('closeLetter');

let opened = false;

openButton.addEventListener('click', () => {
  if (opened) return;
  opened = true;

  intro.classList.add('opening');
  burstParticles();

  // Даём конверту раскрыться и письму выехать, затем полностью убираем его.
  setTimeout(() => {
    intro.classList.add('disappear');
  }, 1250);

  // Открываем именно приложенный PDF на весь экран.
  setTimeout(() => {
    pdf.src = 'letter.pdf#toolbar=1&navpanes=0&view=FitH';
    letterScreen.classList.add('visible');
    letterScreen.setAttribute('aria-hidden', 'false');
  }, 1750);
});

closeButton.addEventListener('click', () => {
  letterScreen.classList.remove('visible');
  letterScreen.setAttribute('aria-hidden', 'true');
  // Возвращаем конверт, если пользователь закрыл просмотр письма.
  setTimeout(() => {
    pdf.src = 'about:blank';
    intro.classList.remove('opening', 'disappear');
    opened = false;
  }, 650);
});

function burstParticles() {
  const box = envelope.getBoundingClientRect();
  const centerX = box.left + box.width / 2;
  const centerY = box.top + box.height / 2;
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('span');
    p.className = 'flake';
    p.style.left = `${centerX + (Math.random() - .5) * 260}px`;
    p.style.top = `${centerY + (Math.random() - .5) * 130}px`;
    p.style.width = `${2 + Math.random() * 4}px`;
    p.style.height = p.style.width;
    p.style.animationDuration = `${2 + Math.random() * 3}s`;
    document.querySelector('.snow').appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}

// Ненавязчивый постоянный снег.
const snow = document.querySelector('.snow');
for (let i = 0; i < 65; i++) {
  const f = document.createElement('span');
  f.className = 'flake';
  f.style.left = `${Math.random() * 100}%`;
  f.style.animationDuration = `${6 + Math.random() * 10}s`;
  f.style.animationDelay = `${Math.random() * -15}s`;
  f.style.opacity = `${.2 + Math.random() * .65}`;
  f.style.width = f.style.height = `${2 + Math.random() * 3}px`;
  snow.appendChild(f);
}
