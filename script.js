const intro = document.getElementById('intro');
const openInvite = document.getElementById('openInvite');
const mainControls = document.getElementById('mainControls');
const sections = document.getElementById('sections');
const sectionEls = document.querySelectorAll('.sections > section');

const introLangBtns = Array.from(intro.querySelectorAll('.lang-btn'));
const mainLangBtns = Array.from(mainControls.querySelectorAll('.lang-btn'));
const allLangBtns = [...introLangBtns, ...mainLangBtns];

const bgAudio = document.getElementById('bgAudio');
const introAudioBtn = document.getElementById('introAudioBtn');
const mainAudioBtn = document.getElementById('audioBtn');
const introAudioIcon = document.getElementById('introAudioIcon');
const mainAudioIcon = document.getElementById('mainAudioIcon');

function updateAudioIcons(isPlaying) {
  const icon = isPlaying ? 'volume_up' : 'volume_off';
  introAudioIcon.textContent = icon;
  mainAudioIcon.textContent = icon;
}

function toggleAudio() {
  if (bgAudio.paused) {
    bgAudio.play().then(() => updateAudioIcons(true)).catch(() => updateAudioIcons(false));
  } else {
    bgAudio.pause();
    updateAudioIcons(false);
  }
}
introAudioBtn.onclick = toggleAudio;
mainAudioBtn.onclick = toggleAudio;

// Only play music after "Open Invitation"
openInvite.onclick = () => {
  intro.classList.add('hide');

  setTimeout(() => {
    mainControls.style.display = 'flex';
    document.querySelector('.wrapper').classList.add('visible'); // Asosiy sahifani ko‘rsatish
  }, 600); // 600ms CSS transform va opacity animatsiyasiga moslashadi

  bgAudio.play().then(() => updateAudioIcons(true)).catch(() => updateAudioIcons(false));
};



let idx = 0, isScroll = false;
function go(i) {
  if (i < 0 || i >= sectionEls.length) return;
  idx = i;
  sections.style.transform = `translateY(${-i * 100}vh)`;
}
window.addEventListener('wheel', e => {
  if (isScroll) return;
  isScroll = true;
  if (e.deltaY > 0 && idx < sectionEls.length - 1) go(idx + 1);
  else if (e.deltaY < 0 && idx > 0) go(idx - 1);
  setTimeout(() => isScroll = false, 700);
}, { passive: true });

let touchY = 0;
window.addEventListener('touchstart', e => touchY = e.touches[0].clientY);
window.addEventListener('touchend', e => {
  const d = touchY - e.changedTouches[0].clientY;
  if (Math.abs(d) > 50) {
    if (d > 0 && idx < sectionEls.length - 1) go(idx + 1);
    else if (d < 0 && idx > 0) go(idx - 1);
  }
});

const locales = {
  uz: { introSub: "Nikoh to‘yi taklifnomasi", openBtn: "Taklifnomani ochish", countTitle: "Bizning muhim kunimizgacha", footer: "Qoldi.", days: "Kun", hours: "Soat", minutes: "Daqiqa", seconds: "Soniya" },
  ru: { introSub: "Свадебное приглашение", openBtn: "Открыть приглашение", countTitle: "До нашего важного дня", footer: "Осталось.", days: "Дней", hours: "Часов", minutes: "Минут", seconds: "Секунд" },
  en: { introSub: "Wedding Invitation", openBtn: "Open Invitation", countTitle: "Until our important day", footer: "Stayed.", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" }
};

const countTitle = document.getElementById('countTitle'),
  countFooter = document.getElementById('countFooter'),
  lblDays = document.getElementById('lbl-days'),
  lblHours = document.getElementById('lbl-hours'),
  lblMinutes = document.getElementById('lbl-minutes'),
  lblSeconds = document.getElementById('lbl-seconds');

function setLangBtns(lang) {
  allLangBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}
function changeLang(lang) {
  setLangBtns(lang);
  const l = locales[lang];
  document.getElementById('introSub').textContent = l.introSub;
  openInvite.textContent = l.openBtn;
  countTitle.textContent = l.countTitle;
  countFooter.textContent = l.footer;
  lblDays.textContent = l.days;
  lblHours.textContent = l.hours;
  lblMinutes.textContent = l.minutes;
  lblSeconds.textContent = l.seconds;

  const type = window.innerWidth <= 768 ? 'mobile' : 'desktop';
  const suffix = window.innerWidth <= 768 ? '-mobile' : '';
  sectionEls.forEach((sec, i) => {
    const img = new Image();
    img.src = `images/${type}/${i + 1}-${lang}${suffix}.png`;
    sec.style.backgroundImage = `url('${img.src}')`;
  });
}
allLangBtns.forEach(b => b.addEventListener('click', () => changeLang(b.dataset.lang)));
changeLang('uz');

function updateCountdown() {
  const end = new Date("September 15, 2026 00:00:00").getTime();
  const diff = end - Date.now();
  if (diff <= 0) return;
  const d = Math.floor(diff / 86400000),
    h = Math.floor((diff % 86400000) / 3600000),
    m = Math.floor((diff % 3600000) / 60000),
    s = Math.floor((diff % 60000) / 1000);
  days.textContent = d;
  hours.textContent = h;
  minutes.textContent = m;
  seconds.textContent = s;
}
setInterval(updateCountdown, 1000);
updateCountdown();

window.addEventListener('resize', () => {
  const active = allLangBtns.find(b => b.classList.contains('active'));
  if (active) changeLang(active.dataset.lang);
});

