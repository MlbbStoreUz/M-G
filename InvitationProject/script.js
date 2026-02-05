/**
 * ----------------------------------------------------------------
 * TO'Y TAKLIFNOMASI - SKRIPT FAYLI (SCRIPT.JS)
 * ----------------------------------------------------------------
 * 
 * --- XAVFSIZLIK TIZIMI (SECURITY SYSTEM) ---
 * Kodni himoyalash va ko'chirishni oldini olish uchun.
 */

(function () {
    // 1. O'ng tugmani bloklash (Context Menu)
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    // 2. Klaviatura tugmalarini bloklash (Shortcuts)
    document.addEventListener('keydown', function (e) {
        // F12 (DevTools)
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            return false;
        }

        // Ctrl+Shift+I (Inspect), Ctrl+Shift+J (Console), Ctrl+Shift+C (Elements)
        if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
            e.preventDefault();
            return false;
        }

        // Ctrl+U (View Source)
        if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
            e.preventDefault();
            return false;
        }

        // Ctrl+S (Save), Ctrl+P (Print)
        if (e.ctrlKey && (e.key === 'S' || e.key === 's' || e.key === 'P' || e.key === 'p')) {
            e.preventDefault();
            return false;
        }
    });

    // 3. Anti-Debugger (Inspect ochilganda ishlaydi)
    setInterval(function () {
        const before = new Date().getTime();
        debugger; // Inspect ochiq bo'lsa,shu yerda to'xtab qoladi
        const after = new Date().getTime();
        if (after - before > 100) {
            // Agar debugger ushlab qolsa, sahifani oqartirib qo'yish yoki yopish
            document.body.innerHTML = '<div style="display:flex;justify-content:center;align-items:center;height:100vh;background:#000;color:red;font-size:24px;font-family:sans-serif;">Xavfsizlik tizimi tomonidan bloklandi!</div>';
        }
    }, 1000);

    // 4. Console Cleare
    // Har safar konsol ochilganda uni tozalab tashlashga harakat qiladi
    if (window.console || window.console.firebug) {
        console.clear();
    }
})();

/**
 * --- SOZLAMALAR (CONFIG) ---
 * Loyihaning asosiy ma'lumotlarini (ismlar, sana, til) shu yerdan o'zgartiring. 
 */

const weddingConfig = {
    // 1. ISMLAR (Bosh harflar) - Tepadagi monogramma (M & M) uchun
    couple: {
        first: "M",  // Birinchi ismning bosh harfi
        second: "M"  // Ikkinchi ismning bosh harfi
    },

    // 2. TO'Y VAQTI - JS formatida (Yil, Oy-1, Kun, Soat, Daqiqa)
    // DIQQAT: Oylar 0 dan boshlangani uchun (10 = Noyabr) deb olinadi.
    date: new Date(2026, 10, 10, 18, 0),

    // 3. SAYT TILI - Sayt ochilgandagi boshlang'ich holat
    defaultLang: 'uz'
};

// --- MATNLAR VA TARJIMALAR (I18N) ---
// Tillarga qarab o'zgaradigan barcha statik matnlar ro'yxati.
const translations = {
    uz: {
        "bismillah": "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
        "greeting": "Assalomu alaykum va rahmatullohi va barakatuhu!",
        "dear-guest": "Hurmatli mehmonimiz!",
        "invite-text": `Sizni nikoh to‘yimizga taklif etishdan mamnunmiz. Allohning amri va Payg‘ambarimiz Muhammad (s.a.v.) sunnatlariga muvofiq, hayot yo‘limizni birga boshlash va go‘zal oila qurish arafasidamiz. Ushbu muqaddas kunimizda duolaringiz va ezgu tilaklaringiz bilan ishtirok etishingiz biz uchun ulkan baxtdir.`,
        "closing": "Sizni kutib qolamiz !",
        "timer-intro": "Bizning muhim kunimizgacha",
        "timer-outro": "Qoldi.",
        "timer-days-label": "Kun",
        "timer-hours-label": "Soat",
        "timer-minutes-label": "Daqiqa",
        "timer-seconds-label": "Soniya",
        "venue-address": "SANTINI restorani",
        "label-day": "KUN",
        "label-time": "SOAT"
    },
    ru: {
        "bismillah": "",
        "greeting": "",
        "dear-guest": "Уважаемый гость!",
        "invite-text": `Мы рады пригласить вас на нашу свадьбу. Мы вместе начинаем свой жизненный путь и строим прекрасную семью. Ваше участие в этом священном дне с молитвами и добрыми пожеланиями-огромное счастье для нас.`,
        "closing": "Ждем вас !",
        "timer-intro": "До нашего важного дня",
        "timer-outro": "Осталось.",
        "timer-days-label": "Дней",
        "timer-hours-label": "Часов",
        "timer-minutes-label": "Минут",
        "timer-seconds-label": "Секунд",
        "venue-address": "ресторан SANTINI",
        "label-day": "ДЕНЬ",
        "label-time": "ВРЕМЯ"
    },
    en: {
        "bismillah": "",
        "greeting": "",
        "dear-guest": "Our dear guest!",
        "invite-text": `We are pleased to invite you to our wedding. Starting our life path together, we are building a beautiful family. Your participation in this holy day with prayers and good wishes is a great happiness for us.`,
        "closing": "We'll wait for you !",
        "timer-intro": "Until our special day",
        "timer-outro": "Left.",
        "timer-days-label": "Days",
        "timer-hours-label": "Hours",
        "timer-minutes-label": "Minutes",
        "timer-seconds-label": "Seconds",
        "venue-address": "SANTINI Restaurant",
        "label-day": "DAY",
        "label-time": "TIME"
    }
};

/**
 * --- LOYIHA DINAMIKASI (DOM LOGIC) ---
 * Hujjat to'liq yuklangandan so'ng barcha funksiyalar ishga tushadi.
 */
document.addEventListener('DOMContentLoaded', () => {
    // HTML elementlarini JS bilan bog'lash (Selectors)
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
        langBtns: document.querySelectorAll('.lang-btn'),
        mapBtns: document.querySelectorAll('.map-btn')
    };

    let isOpen = false; // Kartochka holati (ochilganmi?)
    let isMusicPlaying = false; // Musiqa holati (chalinayaptimi?)

    // 1. ISMLARNI QO'YISH (Config dan olingan ismlarni monogrammaga yozish)
    if (els.initial1) els.initial1.textContent = weddingConfig.couple.first;
    if (els.initial2) els.initial2.textContent = weddingConfig.couple.second;

    // 2. SANA VA LOKALIZATSIYA SOZLAMALARI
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

    /**
     * Sanani tanlangan tilga mos ravishda yangilovchi funksiya.
     * @param {string} lang - Tanlangan til (uz, ru, en)
     */
    const updateDateTime = (lang) => {
        const d = weddingConfig.date;
        const localeData = dateLocales[lang] || dateLocales['uz'];

        // Hafta kunini yuklash
        const weekdayName = localeData.weekdays[d.getDay()];
        if (els.weekday) els.weekday.textContent = weekdayName.toUpperCase();

        // Kun raqamini yuklash
        if (els.day) els.day.textContent = d.getDate();

        // Oy nomini yuklash
        const monthName = localeData.months[d.getMonth()];
        if (els.month) els.month.textContent = monthName.toUpperCase();

        // Soat va daqiqani formatlash (00:00 holatida)
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        if (els.time) els.time.textContent = `${hours}:${minutes}`;
    };

    /**
     * Sayt tilini butunlay o'zgartiruvchi asosiy funksiya.
     * @param {string} lang - Yangi til
     */
    const setLanguage = (lang) => {
        const t = translations[lang];

        // 1. Matnlarni yangilash (data-i18n attributi bo'yicha)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) {
                if (key === 'invite-text') el.innerText = t[key];
                else el.textContent = t[key];
            }
        });

        // 2. Sana va Vaqt blokini tanlangan tilga moslashtirish
        updateDateTime(lang);

        // 3. Tegishli yorliqlarni (KUN/SAOT/ДЕНЬ) almashtirish
        if (els.labelDay && t["label-day"]) els.labelDay.textContent = t["label-day"];
        if (els.labelTime && t["label-time"]) els.labelTime.textContent = t["label-time"];

        // 4. Yuqoridagi til tugmalari holatini o'zgartirish (Active class)
        els.langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // 5. CSS uchun body klassini yangilash (matnlar hajmi va dizayni turlicha bo'lishi mumkin)
        document.body.classList.remove('lang-uz', 'lang-ru', 'lang-en');
        document.body.classList.add('lang-' + lang);
    };

    // Sayt ochilganda boshlang'ich tilni yuklash
    setLanguage(weddingConfig.defaultLang);

    // --- INTERAKTIV QISMLAR (LISTENERS) ---

    // 1. TILNI ALMASHTIRUVCHI TUGMALAR (Tepada)
    els.langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // 2. MUSIQA TIZIMI
    // Ikonkani yangilash
    const updateMusicIcon = (playing) => {
        const musicIcon = els.musicToggle.querySelector('.music-icon');
        if (playing) {
            els.musicToggle.classList.remove('muted');
        } else {
            els.musicToggle.classList.add('muted');
            musicIcon.innerText = '🔇';
        }
    };

    // Musiqani yoqish yoki o'chirish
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

    // Saytga kirib birinchi marta ekranni bosganda musiqani avtomatik yoqish (Brauzer xavfsizligi talabi)
    const startAudioOnce = () => {
        if (!isMusicPlaying) {
            els.bgMusic.play().then(() => {
                isMusicPlaying = true;
                updateMusicIcon(true);
            }).catch(() => { });
        }
    };
    document.addEventListener('click', startAudioOnce);

    // 3. TAKLIFNOMANI OCHISH VA YOPISH (Card handling)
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

    // Muhrga (Pechat) bosilganda kartochkani ochish
    els.sealHalves.forEach(half => half.addEventListener('click', (e) => {
        e.stopPropagation();
        openCard();
    }));

    // Kartochka ustiga bosilganda uni aylantirish (Flip effekti)
    els.card.addEventListener('click', (e) => {
        // Agar bosilgan element tugma bo'lsa yoki tugma ichida bo'lsa, aylantirmaslik
        if (e.target.closest('.map-btn') || e.target.closest('.music-toggle-btn')) {
            return;
        }
        e.stopPropagation();
        els.card.classList.toggle('flipped');
    });

    // Xarita tugmalariga bosilganda kartochka aylanmasligi va brauzerda ochilishi uchun
    els.mapBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Default link harakatini to'xtatamiz
            e.stopPropagation(); // Kartochka aylanmasligi uchun

            const url = btn.getAttribute('href');
            if (url) {
                window.open(url, '_blank'); // Alohida oynada (brauzerda) ochish
            }
        });
    });

    // Qanotlarga (Gates) bosilganda yopilish
    els.gates.forEach(gate => gate.addEventListener('click', (e) => {
        e.stopPropagation();
        closeCard();
    }));

    // --- LANDING OVERLAY (KIRISH OYNASI) MANTIQI ---
    const introOverlay = document.getElementById('intro-overlay');
    const introBtns = document.querySelectorAll('.intro-lang-btn');

    if (introOverlay && introBtns.length > 0) {
        // 1. Mehmon brauzer tilini aniqlash va mos tilni taklif qilish
        const browserLang = navigator.language.split('-')[0];
        const introSubtitle = document.getElementById('intro-subtitle');
        const introTexts = {
            uz: "Marhamat, tilni tanlang",
            ru: "Пожалуйста, выберите язык",
            en: "Please select a language"
        };
        if (introSubtitle) {
            introSubtitle.textContent = introTexts[browserLang] || introTexts['uz'];
        }

        // 2. DINAMIK UZUKLAR GENERATSIYASI (Floating Rings)
        // Uzuklar bir-biriga urilmasligi va chiroyli tarqalishi uchun maxsus algoritm.
        const ringsContainer = document.getElementById('rings-container');
        const createFloatingRings = (count) => {
            if (!ringsContainer) return;
            const paths = ['floatPath1', 'floatPath2', 'floatPath3', 'floatPath4'];

            for (let i = 0; i < count; i++) {
                const ring = document.createElement('div');
                ring.className = 'floating-ring';

                // O'lchamlarni yanada xilma-xil qilish
                const size = Math.random() * 100 + 100; // 100px dan 200px gacha
                ring.style.width = `${size}px`;
                ring.style.height = `${size}px`;

                // Ekranga tarqatish - markazdan qochish mantiqi bilan
                const startTop = Math.random() * 90;
                const startLeft = Math.random() * 90;

                ring.style.top = `${startTop}%`;
                ring.style.left = `${startLeft}%`;
                ring.style.marginTop = `-${size / 2}px`;
                ring.style.marginLeft = `-${size / 2}px`;

                const path = paths[Math.floor(Math.random() * paths.length)];

                // Sekinroq va sokinroq harakat (25-45 soniya)
                const duration = Math.random() * 20 + 25;
                const delay = Math.random() * -45;

                ring.style.animation = `${path} ${duration}s ease-in-out infinite`;
                ring.style.animationDelay = `${delay}s`;

                // Juda nozik shaffoflik
                ring.style.opacity = Math.random() * 0.06 + 0.03;

                ringsContainer.appendChild(ring);
            }
        };
        // 10 ta uzuk chiroyli va tartibli ko'rinish uchun yetarli
        createFloatingRings(10);

        // Landing oynasidagi til tugmalariga bosilganda
        introBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedLang = btn.getAttribute('data-lang');

                // Tilni sozlash
                setLanguage(selectedLang);

                // Kirish oynasini yashirish (Hiding)
                introOverlay.classList.add('hidden');

                // Musiqani ishga tushirishga harakat qilish
                startAudioOnce();
            });
        });
    }

    // --- 4. COUNTDOWN TIMER LOGIC ---
    const updateCountdown = () => {
        const weddingDate = weddingConfig.date;
        const now = new Date();
        const diff = weddingDate - now;

        const dEl = document.getElementById('timer-days');
        const hEl = document.getElementById('timer-hours');
        const mEl = document.getElementById('timer-minutes');
        const sEl = document.getElementById('timer-seconds');

        if (diff <= 0) {
            if (dEl) dEl.textContent = '0';
            if (hEl) hEl.textContent = '00';
            if (mEl) mEl.textContent = '00';
            if (sEl) sEl.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        if (dEl) dEl.textContent = days;
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
        if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
    };

    // Har bir sekundda yangilash (Update every second)
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
});

