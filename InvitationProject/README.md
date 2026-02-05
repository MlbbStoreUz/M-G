# ✨ Interaktiv To'y Taklifnomasi (Wedding Invitation)

Ushbu loyiha zamonaviy, nafis va interaktiv **Veb To'y Taklifnomasi** hisoblanadi. Mehmonlarga shunchaki qog'oz yoki rasm emas, balki "tirik" va esda qolarli taklifnoma yuborishni istaganlar uchun maxsus tayyorlangan. Loyiha eng so'nggi veb-texnologiyalar yordamida yaratilgan bo'lib, 3D animatsiyalar va yoqimli dizaynga ega.

---

## 🌟 Asosiy Imkoniyatlar

Ushbu taklifnoma oddiy sayt emas, u quyidagi o'ziga xos xususiyatlarga ega:

1.  **3D "Gatefold" Ochilish Effekti:**
    *   Taklifnoma xuddi haqiqiy qog'oz konvert kabi ikki tomonga ochiladi.
    *   Tashqi tomonda maxsus naqshlar va "Surin" (Wax Seal) muhri mavjud.
    *   Muhr bosilganda taklifnoma animatsiya bilan ochiladi.

2.  **Ko'p Tillilik (Multi-language):**
    *   Bir vaqtning o'zida **O'zbek (UZ)**, **Rus (RU)** va **Ingliz (EN)** tillarini qo'llab-quvvatlaydi.
    *   Mehmon saytga kirganda tilni o'zi tanlashi mumkin.
    *   Til o'zgarganda sana, vaqt va barcha matnlar avtomatik tarjima qilinadi.

3.  **Jonli Fon va Kirish Qismi:**
    *   Sayt yuklanganda ekranda "suzib yuruvchi" nafis uzuklar (Floating Rings) animatsiyasi paydo bo'ladi.
    *   Bu qism mehmonni kutib olish va tilni tanlash uchun xizmat qiladi.

4.  **Orqa Fon Musiqasi:**
    *   Taklifnoma ochilishi bilan yoqimli musiqa yangraydi.
    *   Foydalanuvchi musiqani o'zi o'chirishi yoki yoqishi mumkin (ovozsiz rejim tugmasi mavjud).

5.  **Vaqt Hisoblagich (Countdown Timer):**
    *   To'y kunigacha qancha vaqt qolganini (kun, soat, daqiqa, soniya) ko'rsatib turadi.

6.  **Xarita va Manzil:**
    *   To'y bo'ladigan joy manzili ko'rsatilgan.
    *   **Apple Maps**, **Yandex Maps** va **Google Maps** tugmalari orqali to'g'ridan-to'g'ri lokatsiyani ochish imkoniyati.

---

## 📂 Loyiha Tuzilishi

Loyiha quyidagi asosiy fayllar va papkalardan iborat:

*   **`index.html`** – Saytning "skeleti". Barcha ko'rinadigan qismlar, matnlar va tugmalar shu yerda joylashgan.
*   **`style.css`** – Saytning "ko'rinishi". Dizayn, ranglar, shriftlar va 3D animatsiyalar uchun javob beradi.
*   **`script.js`** – Saytning "miyasi". Tilni o'zgartirish, vaqtni hisoblash, musiqani boshqarish va animatsiyalarni ishlashini ta'minlaydi.
*   **`assets/`** – Yordamchi fayllar papkasi.
    *   `music.mp3` – Orqa fonda calinadigan musiqa fayli.

---

## 🚀 Qanday Ishlatish Kerak?

Saytni ishga tushirish juda oddiy. Sizga hech qanday murakkab server yoki dastur kerak emas.

1.  Loyihani yuklab oling.
2.  `index.html` faylini istalgan zamonaviy brauzerda (Chrome, Safari, Telegram ichida va h.k.) oching.
3.  Tamom! Taklifnoma ishlashga tayyor.

---

## ⚙️ Sozlamalar (O'zgartirish Kiritish)

Loyihani o'zingizga moslashtirish uchun **`script.js`** faylini har qanday matn muharririda (Notepad, VS Code, Sublime Text) oching. Faylning eng yuqori qismida **`weddingConfig`** bo'limini toping.

### 1. Kelin-Kuyov Ismlarini O'zgartirish

Monogramma (M&M kabi) bosh harflarini o'zgartirish uchun:

```javascript
couple: {
    first: "A",  // Kuyovning ismi (yoki kelinning) bosh harfi
    second: "B"  // Kelinning ismi (yoki kuyovning) bosh harfi
}
```

### 2. To'y Sanasini Belgilash

To'y kuni va vaqtini to'g'ri ko'rsatish uchun `date` qatorini o'zgartiring:

```javascript
// Yil, Oy (0=Yanvar, 1=Fevral, ... 10=Noyabr), Kun, Soat, Daqiqa
date: new Date(2026, 10, 10, 18, 0) 
```
*Eslatma: Oylar 0 dan boshlanadi! Yanvar = 0, Dekabr = 11.*

### 3. Matnlarni O'zgartirish

Agar taklifnoma matnini (she'r yoki tilakni) o'zgartirmoqchi bo'lsangiz, `script.js` dagi **`translations`** obyektini toping.
U yerda `uz`, `ru` va `en` tillari uchun alohida matnlar yozilgan.

Misol:
```javascript
"invite-text": "Sizni aziz farzandlarimizning nikoh to'yiga taklif qilamiz...",
```

### 4. Manzil va Xaritani O'zgartirish

1.  **Matn:** `script.js` dagi `"venue-address"` qatorini o'zgartiring.
2.  **Havolalar (Linklar):** `index.html` faylini oching va pastki qismdagi `map-links` bo'limini toping. `href="..."` ichidagi manzillarni o'zingizning to'yxonangiz lokatsiyasiga almashtiring.

### 5. Musiqani Almashtirish

O'zingiz hohlagan musiqani qo'yish uchun:
1.  Musiqa faylini `.mp3` formatda tayyorlang.
2.  Uni `music.mp3` deb nomlang.
3.  **`assets`** papkasi ichiga tashlang (eski fayl o'rniga).

---

## 📱 Telefonlarda Ko'rinishi

Loyiha to'liq **Adaptiv (Responsive)**. Bu degani u kompyuterda ham, Planshetda ham va eng muhimi **Smartfonlarda** ham ideal ko'rinadi. 
Telegram orqali yuborilganda ham to'g'ridan-to'g'ri ochiladi va chiroyli ko'rinish beradi.

---

## 🛠 Texnologiyalar

*   **HTML5** - Semantik markirovka.
*   **CSS3** - Flexbox, Grid, 3D Transforms, Keyframe Animations.
*   **JavaScript (ES6+)** - DOM Manipulation, Date Objects, Audio API.
*   **Google Fonts** - Italianno, Marcellus, Playfair Display, Cormorant Garamond.

---

Agar savollaringiz bo'lsa yoki yordam kerak bo'lsa, loyiha muallifi bilan bog'laning.

**Baxtli kunlar uchun maxsus tayyorlandi!** ❤️
