/**
 * ----------------------------------------------------------------
 * TO'Y TAKLIFNOMASI - SKRIPT FAYLI (SCRIPT.JS)
 * ----------------------------------------------------------------
 * 
 * --- SOZLAMALAR (CONFIG) ---
 * Barcha ma'lumotlarni shu yerdan o'zgartiring. 
 * Sayt avtomatik ravishda barcha joylarga qo'yib chiqadi.
 */

const weddingConfig = {
    // 1. ISMLAR (Bosh harflar) - Tepadagi M & M uchun
    couple: {
        first: "M",  // Kuyov (yoki 1-ism)
        second: "M"  // Kelin (yoki 2-ism)
    },

    // 2. TO'Y VAQTI (Yil, Oy-0 dan boshlanadi, Kun, Soat, Daqiqa)
    // Diqqat: Oy 0 dan boshlanadi! (0 = Yanvar, 9 = Oktyabr, 10 = Noyabr)
    date: new Date(2026, 10, 10, 18, 0), // 2026-yil, 10-Oktyabr (Oy=10), Soat 18:00

    // 3. SAYT TILI (Boshlang'ich til)
    defaultLang: 'uz'
};

// --- TARJIMALAR (STATIC TEXTS) ---
// Sana va ismlardan tashqari o'zgarmas matnlar
const translations = {
    uz: {
        "bismillah": "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
        "greeting": "Assalomu alaykum va rahmatullohi va barakatuhu!",
        "dear-guest": "Hurmatli mehmonimiz!",
        "invite-text": `Sizni nikoh to‘yimizga taklif etishdan mamnunmiz. Allohning amri va Payg‘ambarimiz Muhammad (s.a.v.) sunnatlariga muvofiq, hayot yo‘limizni birga boshlash va go‘zal oila qurish arafasidamiz. Ushbu muqaddas kunimizda duolaringiz va ezgu tilaklaringiz bilan ishtirok etishingiz biz uchun ulkan baxtdir.`,
        "closing": "Sizni kutib qolamiz !",
        "label-day": "KUN",
        "label-time": "SOAT"
    },
    ru: {
        "bismillah": "",
        "greeting": "",
        "dear-guest": "Уважаемый гость!",
        "invite-text": `Мы рады пригласить вас на нашу свадьбу. Мы вместе начинаем свой жизненный путь и строим прекрасную семью. Ваше участие в этом священном дне с молитвами и добрыми пожеланиями-огромное счастье для нас.`,
        "closing": "Ждем вас !",
        "label-day": "ДЕНЬ",
        "label-time": "ВРЕМЯ"
    },
    en: {
        "bismillah": "",
        "greeting": "",
        "dear-guest": "Our dear guest!",
        "invite-text": `We are pleased to invite you to our wedding. Starting our life path together, we are building a beautiful family. Your participation in this holy day with prayers and good wishes is a great happiness for us.`,
        "closing": "We'll wait for you !",
        "label-day": "DAY",
        "label-time": "TIME"
    }
};

/**
 * --- ASOSIY MANTIQ (CORE LOGIC) ---
 * Bu yerga tegish shart emas, barchasi avtomatik ishlaydi.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Elementlarni olish
    const els = {
        initial1: document.getElementById('initial1'),
        initial2: document.getElementById('initial2'),
        weekday: document.getElementById('weekday'),
        day: document.getElementById('day'),
        month: document.getElementById('month'),
        time: document.getElementById('time'),
        labelDay: document.getElementById('labelDay'),
        labelTime: document.getElementById('labelTime'),
        container: document.getElementById('invitationContainer'),
        card: document.getElementById('invitationCard'),
        sealHalves: document.querySelectorAll('.wax-seal-half'),
        gates: document.querySelectorAll('.gate'),
        musicToggle: document.getElementById('musicToggle'),
        bgMusic: document.getElementById('bgMusic'),
        langBtns: document.querySelectorAll('.lang-btn')
    };

    let isOpen = false;
    let isMusicPlaying = false;

    // 1. ISMLARNI QO'YISH
    if (els.initial1) els.initial1.textContent = weddingConfig.couple.first;
    if (els.initial2) els.initial2.textContent = weddingConfig.couple.second;

    // 2. SANA VA VAQTNI FORMATLASH (MANUAL)
    const dateLocales = {
        uz: {
            months: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktyabr", "Noyabr", "Dekabr"],
            weekdays: ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"]
        },
        ru: {
            months: ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"],
            weekdays: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"]
        },
        en: {
            months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
            weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        }
    };

    const updateDateTime = (lang) => {
        const d = weddingConfig.date;
        const localeData = dateLocales[lang] || dateLocales['uz'];

        // Hafta kuni
        const weekdayName = localeData.weekdays[d.getDay()];
        if (els.weekday) els.weekday.textContent = weekdayName.toUpperCase();

        // Kun
        if (els.day) els.day.textContent = d.getDate();

        // Oy
        const monthName = localeData.months[d.getMonth()];
        if (els.month) els.month.textContent = monthName.toUpperCase();

        // Vaqt (18:00) - Bu qism standart qolaveradi, chunki raqamlar o'zgarmaydi
        // Faqat soat va daqiqani chiroyli chiqarish (0 bilan)
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        if (els.time) els.time.textContent = `${hours}:${minutes}`;
    };

    // 3. TARJIMALARNI QO'LLASH
    const setLanguage = (lang) => {
        const t = translations[lang];

        // 1. Data-i18n elementlari
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) {
                if (key === 'invite-text') el.innerText = t[key];
                else el.textContent = t[key];
            }
        });

        // 2. Sana va Vaqtni yangilash (lokal bo'yicha)
        updateDateTime(lang);

        // 3. Label lar (KUN/SAOT)
        if (els.labelDay && t["label-day"]) els.labelDay.textContent = t["label-day"];
        if (els.labelTime && t["label-time"]) els.labelTime.textContent = t["label-time"];

        // 4. Tugmalar holati
        els.langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // 5. Body uchun klass qo'shish (CSS da matn hajmini boshqarish uchun)
        document.body.classList.remove('lang-uz', 'lang-ru', 'lang-en');
        document.body.classList.add('lang-' + lang);
    };

    // Dastlabki ishga tushirish
    setLanguage(weddingConfig.defaultLang);

    // --- INTERAKTIVLIK (Musiqa, Ochilish) ---

    // Til tugmalari
    els.langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Musiqa
    const updateMusicIcon = (playing) => {
        const musicIcon = els.musicToggle.querySelector('.music-icon');
        if (playing) {
            els.musicToggle.classList.remove('muted');
        } else {
            els.musicToggle.classList.add('muted');
            musicIcon.innerText = '🔇';
        }
    };

    const toggleMusic = () => {
        if (isMusicPlaying) {
            els.bgMusic.pause();
            isMusicPlaying = false;
            updateMusicIcon(false);
        } else {
            els.bgMusic.play().then(() => {
                isMusicPlaying = true;
                updateMusicIcon(true);
            }).catch(console.warn);
        }
    };

    els.musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMusic();
    });

    // Avtomatik musiqa (birinchi klikda)
    const startAudioOnce = () => {
        if (!isMusicPlaying) {
            els.bgMusic.play().then(() => {
                isMusicPlaying = true;
                updateMusicIcon(true);
                // Listenerni olib tashlamaymiz, chunki landing overlay ham chaqiradi
            }).catch(() => { });
        }
    };
    document.addEventListener('click', startAudioOnce);

    // Taklifnomani ochish
    const openCard = () => {
        if (!isOpen) {
            isOpen = true;
            els.container.classList.add('open');
        }
    };

    const closeCard = () => {
        if (isOpen) {
            isOpen = false;
            els.container.classList.remove('open');
            els.card.classList.remove('flipped');
        }
    };

    els.sealHalves.forEach(half => half.addEventListener('click', (e) => {
        e.stopPropagation();
        openCard();
    }));

    els.card.addEventListener('click', (e) => {
        e.stopPropagation();
        els.card.classList.toggle('flipped');
    });

    els.gates.forEach(gate => gate.addEventListener('click', (e) => {
        e.stopPropagation();
        closeCard();
    }));

    // --- LANDING OVERLAY MANTIQI ---
    const introOverlay = document.getElementById('intro-overlay');
    const introBtns = document.querySelectorAll('.intro-lang-btn');

    if (introOverlay && introBtns.length > 0) {
        // 1. Brauzer tilini aniqlash va yozuvni o'zgartirish
        const browserLang = navigator.language.split('-')[0]; // masalan: 'uz', 'ru', 'en'
        const introSubtitle = document.getElementById('intro-subtitle');
        const introTexts = {
            uz: "Marhamat, tilni tanlang",
            ru: "Пожалуйста, выберите язык",
            en: "Please select a language"
        };
        if (introSubtitle) {
            introSubtitle.textContent = introTexts[browserLang] || introTexts['uz'];
        }

        // 2. Dinamik uzuklarni yaratish (floating rings - DISTRIBUTED VERSION)
        const ringsContainer = document.getElementById('rings-container');
        const createFloatingRings = (count) => {
            if (!ringsContainer) return;
            const paths = ['bouncePath1', 'bouncePath2', 'bouncePath3', 'bouncePath4'];

            for (let i = 0; i < count; i++) {
                const ring = document.createElement('div');
                ring.className = 'floating-ring';

                // Random o'lcham (150px dan 300px gacha)
                const size = Math.random() * 150 + 150;
                ring.style.width = `${size}px`;
                ring.style.height = `${size}px`;

                // TARQOQ JOYLASHTIRISH: Har birini har xil joydan boshlaymiz
                const startTop = Math.random() * 80 + 10; // 10% dan 90% gacha
                const startLeft = Math.random() * 80 + 10;
                ring.style.top = `${startTop}%`;
                ring.style.left = `${startLeft}%`;
                ring.style.marginTop = `-${size / 2}px`;
                ring.style.marginLeft = `-${size / 2}px`;

                // Tasodifiy yo'nalish (path)
                const path = paths[Math.floor(Math.random() * paths.length)];

                // Animatsiya davomiyligi va kechikishi
                const duration = Math.random() * 10 + 20; // Yanada sekinroq (20-30s)
                const delay = Math.random() * -30;
                ring.style.animation = `${path} ${duration}s linear infinite`;
                ring.style.animationDelay = `${delay}s`;

                // Shaffoflik (yanada nozikroq)
                ring.style.opacity = Math.random() * 0.08 + 0.04;

                ringsContainer.appendChild(ring);
            }
        };
        createFloatingRings(12); // Sonini kamaytirdik (ustma-ust tushmasligi uchun)

        introBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedLang = btn.getAttribute('data-lang');

                // 1. Tilni o'rnatish
                setLanguage(selectedLang);

                // 2. Overlayni yashirish
                introOverlay.classList.add('hidden');

                // 3. Musiqa uchun startAudioOnce ni chaqirish
                startAudioOnce();
            });
        });
    }
});
