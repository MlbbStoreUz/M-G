document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const invitationContainer = document.getElementById('invitationContainer');
    const invitationCard = document.getElementById('invitationCard');
    const gates = document.querySelectorAll('.gate');
    const sealHalves = document.querySelectorAll('.wax-seal-half');

    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const langBtns = document.querySelectorAll('.lang-btn');

    let isOpen = false;
    let isMusicPlaying = false;

    // --- Translations Data ---
    const translations = {
        uz: {
            "title": "To'y Taklifnomasi",
            "date": "15-SENTYABR, 2026",
            "flip-hint": "Aylantirish uchun bosing",
            "location-title": "Manzil",
            "location-name": "\"Oqshom\" To'yxonasi",
            "address": "Toshkent shahri, Yunusobod tumani",
            "time": "Soat 18:00 da"
        },
        ru: {
            "title": "Свадебное Приглашение",
            "date": "15 СЕНТЯБРЯ, 2026",
            "flip-hint": "Нажмите, чтобы перевернуть",
            "location-title": "Место встречи",
            "location-name": "Торжественный зал \"Окшом\"",
            "address": "город Ташкент, Юнусабадский район",
            "time": "В 18:00 часов"
        },
        en: {
            "title": "Wedding Invitation",
            "date": "SEPTEMBER 15, 2026",
            "flip-hint": "Click to flip card",
            "location-title": "Location",
            "location-name": "\"Oqshom\" Wedding Hall",
            "address": "Tashkent City, Yunusobod District",
            "time": "At 6:00 PM"
        }
    };

    // --- Localization Logic ---
    const setLanguage = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update active button state
        langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
    };

    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setLanguage(btn.getAttribute('data-lang'));
        });
    });

    // --- Audio Logic ---
    const toggleMusic = () => {
        const musicIcon = musicToggle.querySelector('.music-icon');
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.classList.add('muted');
            musicIcon.innerText = '🔇';
        } else {
            bgMusic.play().then(() => {
                musicToggle.classList.remove('muted');
                musicIcon.innerText = '🔊';
            }).catch(e => console.log("Audio play blocked", e));
        }
        isMusicPlaying = !isMusicPlaying;
    };

    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMusic();
    });

    // Handle initial audio play (browsers require interaction)
    const startAudioOnce = () => {
        if (!isMusicPlaying) {
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.remove('muted');
                musicToggle.querySelector('.music-icon').innerText = '🔊';
            }).catch(() => {
                // Keep icon muted if play fails
            });
        }
        document.removeEventListener('click', startAudioOnce);
    };
    document.addEventListener('click', startAudioOnce);

    // --- Invitation Interaction Logic ---

    // Open: ONLY via Seal
    sealHalves.forEach(half => {
        half.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!isOpen) {
                isOpen = true;
                invitationContainer.classList.add('open');
            }
        });
    });

    // Flip: When clicking the card
    invitationCard.addEventListener('click', (e) => {
        e.stopPropagation();
        invitationCard.classList.toggle('flipped');
    });

    // Close: When clicking the gates (from inside)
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
