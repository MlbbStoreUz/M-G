/**
 * Wedding Invitation - Asosiy Logika
 * Barcha interaktiv harakatlar va mahalliylashtirishni boshqaradi.
 */
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Elementlarni tanlab olish ---
    const invitationContainer = document.getElementById('invitationContainer');
    const invitationCard = document.getElementById('invitationCard');
    const gates = document.querySelectorAll('.gate');
    const sealHalves = document.querySelectorAll('.wax-seal-half');
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const langBtns = document.querySelectorAll('.lang-btn');

    let isOpen = false;
    let isMusicPlaying = false;

    // --- 2. Tarjimalar bazasi (UZ, RU, EN) ---
    const translations = {
        uz: {
            "guest-title": "Hurmatli mehmonimiz!",
            "main-text": `Sizni bizning nikoh to‘yimizga taklif etishdan mamnunmiz.
Allohning amri va Payg‘ambarimiz sollallohu alayhi vasallam sunnatlariga muvofiq
hayot yo‘limizni birga boshlab, go‘zal bir oila qurmoqdamiz.

Ushbu muqaddas kunimizda Sizning duolar va ezgu tilaklaringiz
bilan ishtirokingiz biz uchun ulkan baxtdir.

Sizni kutib qolamiz!`,

            "date": "15-sentyabr, 2026",
            "flip-hint": "Aylantirish uchun bosing"
        },

        ru: {
            "guest-title": "Уважаемый гость!",
            "main-text": `Мы рады пригласить вас на нашу свадьбу.
Вместе мы начинаем новый жизненный путь и строим прекрасную семью.

Ваше участие в этот священный день с молитвами и добрыми пожеланиями
— огромное счастье для нас.

Ждём вас!`,

            "date": "15 сентября, 2026",
            "flip-hint": "Нажмите, чтобы перевернуть"
        },

        en: {
            "guest-title": "Dear Guest!",
            "main-text": `We are happy to invite you to our wedding.
Together we begin a new journey in life and build a beautiful family.

Your presence on this special day with prayers and kind wishes
means a great deal to us.

We look forward to seeing you!`,

            "date": "September 15, 2026",
            "flip-hint": "Click to flip"
        }
    };


    // --- 3. Tilni boshqarish funksiyasi ---
    const setLanguage = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Faol tugmani belgilash
        langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
    };

    // Til tugmalariga hodisa biriktirish
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // --- 4. Musiqa boshqaruvi ---
    const toggleMusic = () => {
        const musicIcon = musicToggle.querySelector('.music-icon');
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.classList.add('muted');
            musicIcon.innerText = '🔇';
        } else {
            bgMusic.play().then(() => {
                musicToggle.classList.remove('muted');
            }).catch(() => { /* Avtomatik ijro cheklangan bo'lishi mumkin */ });
        }
        isMusicPlaying = !isMusicPlaying;
    };

    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMusic();
    });

    // Brauzer qoidasi bo'yicha foydalanuvchi birinchi marta bosganda musiqani boshlash
    const startAudioOnce = () => {
        if (!isMusicPlaying) {
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.remove('muted');
            }).catch(() => { });
        }
        document.removeEventListener('click', startAudioOnce);
    };
    document.addEventListener('click', startAudioOnce);

    // --- 5. Taklifnoma interaktiv harakatlari ---

    // Muhr orqali ochish
    sealHalves.forEach(half => {
        half.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!isOpen) {
                isOpen = true;
                invitationContainer.classList.add('open');
            }
        });
    });

    // Taklifnoma varag'ini aylantirish
    invitationCard.addEventListener('click', (e) => {
        e.stopPropagation();
        invitationCard.classList.toggle('flipped');
    });

    // Ichkaridan muqovani yopish
    gates.forEach(gate => {
        gate.addEventListener('click', (e) => {
            if (isOpen) {
                e.stopPropagation();
                isOpen = false;
                invitationContainer.classList.remove('open');
                invitationCard.classList.remove('flipped');
            }
        });
    });
});
