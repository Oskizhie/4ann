const CONFIG = {
  headerTitle: "YOU GOT A MAIL!",
  salutation: "Dear Julyana,",
  letterBody: `Happy 4th anniversary, Love!

Grabe, four years na tayo?! Parang kailan lang medyo nagpapa-impress pa tayo sa isa’t isa, tapos ngayon alam na natin lahat ng weird habits, topak, at gutom triggers ng bawat isa. Honestly, deserve mo na ng loyalty award sa tagal mong nagtitiis sa akin at sa hindi mo pagsasawa sa pagmumukha ko after all these years.

Habang pinipili ko ’tong mga pictures natin dito, napangiti na lang ako. Ang dami na pala nating pinagdaanan from our random gala at mga biglaang food trip, hanggang sa mga araw na pareho na tayong sabaw at pagod sa buhay. Looking at how much we’ve grown together over the past four years makes me realize how lucky I am na ikaw ang kasama ko sa lahat ng ’yon.

Beyond all the jokes and kulitan natin, I want you to know how deeply I love you. Sa loob ng apat na taon, ikaw yung naging pinaka safe space ko—yung taong pwede akong maging 100% ako nang walang pretensions... Pretensions???? EME. Kahit sa mga tahimik na araw na magkasama lang tayo at walang ginagawa, or sa mga panahong mabigat ang mundo, ikaw pa rin yung pahinga ko. Knowing you inside and out, and still falling for you a little more every single day, is honestly my favorite feeling. Di man ako showy kung gano kita kamagal pero lam mo na yan hehehe ror.

Thank you for choosing me, for loving me on my best days, and for holding me down on my worst. Four years down, and I still wouldn't trade you for anything (kahit minsan inaaway mo ako pag gutom ka). Here’s to more years, more memories, and a lifetime of loving you.`,
  signOff: "Forever yours, Oski Mapagmahal",
  musicSrc: "./assets/music.mp3",
  photos: [
    { src: "./assets/p1.jpg" },
    { src: "./assets/p2.jpg" },
    { src: "./assets/p3.jpg" },
    { src: "./assets/p4.jpg" },
    { src: "./assets/p5.jpg" },
    { src: "./assets/p6.jpg" }
  ]
};

const app = document.querySelector('#app');
const actionButton = document.querySelector('#action-button');
const envelope = document.querySelector('#envelope');
const backButton = document.querySelector('#back-button');
const music = document.querySelector('#background-music');
const musicToggle = document.querySelector('#music-toggle');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
let stage = 1;
let audioAvailable = true;
let audioStarted = false;
let butterflyFlights = [];

document.querySelector('#header-title').textContent = CONFIG.headerTitle;
document.querySelector('#salutation').textContent = CONFIG.salutation;
document.querySelector('.peek-salutation').textContent = CONFIG.salutation;
document.querySelector('#sign-off').textContent = CONFIG.signOff;
music.src = CONFIG.musicSrc;
CONFIG.letterBody.split(/\n\s*\n/).forEach(paragraph => {
  const p = document.createElement('p');
  p.textContent = paragraph;
  document.querySelector('#letter-body').append(p);
});

function makePolaroid(photo, index) {
  const button = document.createElement('button');
  button.className = 'polaroid';
  button.type = 'button';
  button.setAttribute('aria-label', `View Photo ${index + 1}`);
  const window = document.createElement('span');
  window.className = 'photo-window';
  window.textContent = `Photo ${index + 1}`;
  const img = new Image();
  img.alt = `Photo ${index + 1}`;
  img.loading = 'eager';
  img.src = photo.src;
  img.addEventListener('load', () => { window.textContent = ''; window.append(img); });
  img.addEventListener('error', () => { img.remove(); });
  const icon = document.createElement('span');
  icon.className = 'photo-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = ['♡', '✦', '🎀', '✿', '♥', '✧'][index];
  const tape = document.createElement('span'); tape.className = 'washi'; tape.setAttribute('aria-hidden','true');
  const clip = document.createElement('span'); clip.className = 'paperclip'; clip.setAttribute('aria-hidden','true');
  button.append(window, icon, tape, clip);
  button.addEventListener('click', () => openLightbox(photo, index));
  return button;
}

CONFIG.photos.forEach((photo, index) => {
  document.querySelector(index < 3 ? '#photos-left' : '#photos-right').append(makePolaroid(photo, index));
});

const capybaraArt = `<svg class="capybara-art" viewBox="0 0 88 64" aria-hidden="true"><ellipse cx="41" cy="45" rx="31" ry="16" fill="#a96e49"/><path d="M45 36c4-12 13-19 25-18 9 1 14 8 14 17v13H48z" fill="#b97b52"/><ellipse cx="70" cy="44" rx="13" ry="8" fill="#d39a70"/><circle cx="64" cy="29" r="2.1" fill="#302321"/><path d="M57 20q-1-8 5-9 7 2 5 10" fill="#94603f"/><path d="M14 51v8m17-4v5m31-5v5" stroke="#71452f" stroke-width="5" stroke-linecap="round"/><circle cx="79" cy="42" r="1.5" fill="#71452f"/></svg>`;
function addCapybara(parent, position) {
  const peek = document.createElement('span');
  peek.className = `capybara-peek ${position}`;
  peek.setAttribute('aria-hidden', 'true');
  peek.innerHTML = capybaraArt;
  parent.append(peek);
}

['page-left-top','page-right-top','page-left-bottom','page-right-bottom'].forEach(position => addCapybara(document.querySelector('#scrapbook'), position));
['letter-back-left','letter-back-right'].forEach(position => addCapybara(document.querySelector('.scrapbook-inner'), position));
document.querySelectorAll('.polaroid').forEach((photoFrame, index) => addCapybara(photoFrame, index % 2 ? 'photo-peek-left' : 'photo-peek-right'));

const butterflySvg = `<svg viewBox="0 0 64 56" class="butterfly-art"><path d="M31 27C17 1 2 6 8 22c3 8 12 10 22 9C13 31 11 49 21 49c5 0 9-8 11-17 2 9 6 17 11 17 10 0 8-18-9-18 10 1 19-1 22-9 6-16-9-21-23 5Z" fill="url(#wing)" stroke="#a34372" stroke-width="1.5"/><path d="M31 27 14 14m19 13 17-13" fill="none" stroke="#fff6" stroke-width="1.4"/><ellipse cx="32" cy="32" rx="2.5" ry="11" fill="#674052"/><path d="m30 22-5-7m9 7 5-7" fill="none" stroke="#674052" stroke-width="1.4" stroke-linecap="round"/><defs><linearGradient id="wing" x1="8" y1="8" x2="56" y2="49"><stop stop-color="#ffd6e8"/><stop offset=".5" stop-color="#e6a9df"/><stop offset="1" stop-color="#ffdbad"/></linearGradient></defs></svg>`;
const butterflyLayer = document.querySelector('#butterfly-layer');
const butterflyNodes = Array.from({ length: 2 }, (_, index) => {
  const butterfly = document.createElement('span');
  butterfly.className = `butterfly-flight butterfly-${index + 1}`;
  butterfly.innerHTML = `${butterflySvg.replaceAll('wing', `wing-${index}`)}<i>✧</i><i>✦</i><i>✧</i><i>·</i>`;
  butterflyLayer.append(butterfly);
  return butterfly;
});

function randomBetween(min, max) { return min + Math.random() * (max - min); }
function startButterflyFlights() {
  butterflyFlights.forEach(flight => flight.cancel());
  butterflyFlights = butterflyNodes.map((node, index) => {
    const margin = 60;
    const width = Math.max(180, window.innerWidth - margin * 2);
    const height = Math.max(180, window.innerHeight - margin * 2);
    const points = Array.from({ length: 7 }, () => ({ x: margin + Math.random() * width, y: margin + Math.random() * height }));
    points.push(points[0]);
    const keyframes = points.map((point, pointIndex) => ({
      transform: `translate(${point.x}px, ${point.y}px) rotate(${randomBetween(-35, 35)}deg) scale(${pointIndex % 2 ? .9 : 1})`
    }));
    return node.animate(keyframes, { duration: randomBetween(22000, 32000) + index * 3500, iterations: Infinity, easing: 'ease-in-out', delay: -randomBetween(0, 9000) });
  });
}

function setStage(next) {
  stage = next;
  app.classList.remove('stage-one','stage-two','stage-three','stage-four');
  app.classList.add(`stage-${['one','two','three','four'][next - 1]}`);
  if (next === 4) startButterflyFlights();
  else butterflyFlights.forEach(flight => flight.cancel());
  if (next === 1) {
    actionButton.textContent = 'click here to claim your mail!';
    actionButton.hidden = false;
    document.querySelector('#peek-helper').style.opacity = '';
  } else if (next === 2) {
    actionButton.textContent = 'tap on the envelope to open it!';
    actionButton.hidden = false;
  } else {
    actionButton.hidden = true;
  }
}

async function startMusic() {
  if (audioStarted || !audioAvailable) return;
  audioStarted = true;
  music.volume = 0;
  try {
    await music.play();
    musicToggle.hidden = false;
    let volume = 0;
    const fade = window.setInterval(() => {
      volume = Math.min(1, volume + 0.06);
      music.volume = volume;
      if (volume >= 1) clearInterval(fade);
    }, 100);
  } catch {
    audioAvailable = false;
    musicToggle.hidden = true;
  }
}

music.addEventListener('error', () => { audioAvailable = false; musicToggle.hidden = true; });
musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.setAttribute('aria-label','Pause background music'); musicToggle.title = 'Pause music'; }
    catch { audioAvailable = false; musicToggle.hidden = true; }
  } else {
    music.pause(); musicToggle.setAttribute('aria-label','Play background music'); musicToggle.title = 'Play music';
  }
});

actionButton.addEventListener('click', async () => {
  if (stage === 1) { setStage(2); await startMusic(); }
  else if (stage === 2) setStage(3);
});
envelope.addEventListener('click', () => { if (stage === 2) setStage(3); else if (stage === 3) setStage(4); });
backButton.addEventListener('click', () => setStage(3));

function openLightbox(photo, index) {
  lightboxImage.replaceChildren();
  const img = new Image();
  img.alt = `Photo ${index + 1}`;
  img.src = photo.src;
  img.addEventListener('load', () => lightboxImage.replaceChildren(img));
  img.addEventListener('error', () => {
    const fallback = document.createElement('span');
    fallback.className = 'photo-window';
    fallback.textContent = `Photo ${index + 1}`;
    lightboxImage.replaceChildren(fallback);
  });
  lightbox.hidden = false;
  document.querySelector('#lightbox-close').focus();
}
function closeLightbox() { lightbox.hidden = true; }
document.querySelector('#lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
