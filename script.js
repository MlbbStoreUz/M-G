document.addEventListener('DOMContentLoaded', () => {

  // =============================
  // ELEMENTLARNI TANLAB OLISH
  // =============================
  const envelope = document.getElementById('envelope');
  const leftFlap = document.getElementById('leftFlap');
  const rightFlap = document.getElementById('rightFlap');
  const cardWrapper = document.getElementById('cardWrapper');
  const frontCard = document.getElementById('frontCard');
  const backCard = document.getElementById('backCard');
  const bow = document.getElementById('bow');
  const openBtn = document.getElementById('openBtn');
  const leftClose = document.getElementById('leftClose');
  const rightClose = document.getElementById('rightClose');
  const flipHint = document.getElementById('flipHint');

  const langBtns = document.querySelectorAll('.lang-btn');

  // =============================
  // MATNLAR (TILLAR)
  // =============================
  const TEXTS = {
    uz: { open: 'Ochish', monogram: 'M & G', title: 'Sizni nikohga taklif qilamiz', meta: '2025‑09‑15 · 18:00 · Santini Restorani', details: 'Detallar', back: 'Marosim: 18:00 — Qabul: 19:30 — Tel: +998 90 123 45 67', help: 'Taklifnoma ustiga bosing — old/orqa almashtirish.', flipHint: '↺' },
    en: { open: 'Open', monogram: 'M & G', title: 'You are invited to our wedding', meta: '2025‑09‑15 · 18:00 · Santini Restaurant', details: 'Details', back: 'Ceremony: 18:00 — Reception: 19:30 — Tel: +998 90 123 45 67', help: 'Click on the card to flip.', flipHint: '↺' },
    ru: { open: 'Открыть', monogram: 'M & G', title: 'Вы приглашены на нашу свадьбу', meta: '2025‑09‑15 · 18:00 · Ресторан Santini', details: 'Детали', back: 'Церемония: 18:00 — Прием: 19:30 — Тел: +998 90 123 45 67', help: 'Нажмите на карточку, чтобы перевернуть.', flipHint: '↺' }
  };

  let lang = 'uz';

  // =============================
  // TIL ALMASHISH FUNKSIYASI
  // =============================
  function updateLang() {
    const t = TEXTS[lang];
    openBtn.textContent = t.open;
    document.getElementById('monogram').textContent = t.monogram;
    document.getElementById('title').textContent = t.title;
    document.getElementById('meta').textContent = t.meta;
    document.getElementById('detailsTitle').textContent = t.details;
    document.getElementById('backText').textContent = t.back;
    flipHint.textContent = t.flipHint; // faqat ↺ belgisi
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      langBtns.forEach(x => x.classList.remove('active'));
      btn.classList.add('active');
      lang = btn.dataset.lang;
      updateLang();
    });
  });

  updateLang();

  // =============================
  // HOLATLAR
  // =============================
  let opened = false;
  let flipped = false;

  // =============================
  // MUQOVANI OCHISH
  // =============================
  openBtn.addEventListener('click', () => {
    if (opened) return;
    envelope.classList.add('open');
    opened = true;
  });

  // =============================
  // MUQOVANI YOPISH
  // =============================
  function closeEnvelope() {
    envelope.classList.remove('open', 'flip');
    cardWrapper.style.transform = 'translate(-50%,-50%) scale(0.9)';
    opened = false;
    flipped = false;
  }

  leftFlap.addEventListener('click', () => { if (opened) closeEnvelope(); });
  rightFlap.addEventListener('click', () => { if (opened) closeEnvelope(); });
  leftClose.addEventListener('click', closeEnvelope);
  rightClose.addEventListener('click', closeEnvelope);

  // =============================
  // CARDNI AYLANTIRISH (front/back)
  // =============================
  cardWrapper.addEventListener('click', () => {
    if (!opened) return;
    flipped = !flipped;
    envelope.classList.toggle('flip', flipped);
  });

});
