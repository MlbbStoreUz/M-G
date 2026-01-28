# 💍 Elegant Wedding Invitation | Premium 3D Web Experience

Ushbu loyiha zamonaviy web-texnologiyalar (HTML5, CSS3, Vanilla JS) yordamida yaratilgan, yuqori darajadagi interaktiv va premium dizaynli 3D to'y taklifnomasidir. Loyiha "Sage Green & Floral" mavzusida ishlab chiqilgan bo'lib, har bir detal mukammal visual uyg'unlikka ega.

---

## 📂 Loyiha Topologiyasi (File Structure)

```text
InvitationProject/
├── assets/                  # Vizual va audio resurslar
│   ├── bg.jpg               # Asosiy fon (Textured background)
│   ├── uzuk.png             # Muhrdagi oltin uzuk rasmi (Transparency: Yes)
│   ├── filigree-pattern.png # Lazer-kesim naqshlari (Gate patterns)
│   └── music.mp3            # Fandagi musiqa (Loop: Yes)
├── index.html               # Semantik HTML5 strukturasi
├── style.css                # Komponentlarga bo'lingan CSS3 (Modern UI)
├── script.js                # Interaktivlik va mahalliylashtirish logikasi
└── README.md                # Loyiha hujjatlari
```

---

## 🎨 Dizayn Texnologiyalari (Design Tokens)

Loyihada **"Nafislik va Sifat"** tamoyiliga tayanib, quyidagi ranglar palitrasi ishlatilgan:
- **Sage Green (#a7b89d)**: Asosiy urg'u beruvchi rang.
- **Seal Color (#8a9a7e)**: Mum muhr rangining asosi.
- **Interior Bg (#d2d7d0)**: Ichki fonning premium soyasi.
- **Typography**: 
  - `Cormorant Garamond`: Klassik va rasmiy matnlar uchun.
  - `Great Vibes`: Kelin va kuyov ismlari uchun (Elegant cursives).

---

## 🛠 Texnik Xususiyatlar (Engine)

### 1. 3D Animatsiyalar (CSS3 Transforms)
- **Gatefold Interaction**: `perspective` va `rotateY` yordamida muqova qanotlarining realistik ochilishi.
- **Glassmorphism**: Boshqaruv paneli uchun `backdrop-filter: blur(15px)` effekti.
- **Laser-Cut Simulation**: `filter: sepia() saturate()` yordamida PNG naqshlarni metall/oltin ko'rinishiga keltirish.

### 2. Funksionallik (JavaScript)
- **Multi-tilda qo'llab-quvvatlash**: UZ, RU, EN tillari uchun `data-i18n` atributli tizim.
- **Audio Management**: Brauzer cheklovlarini hisobga olgan holda foydalanuvchi birinchi marta bosganda avtomatik musiqani boshlash.
- **Responsive Engine**: `vmin` va `min()` funksiyalari orqali istalgan mobil qurilmada (iPhone/Android) proportsional masshtablash.

---

## 🚀 O'rnatish va Ishga Tushirish

1. Ushbu loyihani kompyuteringizga yuklab oling.
2. `assets/` papkasiga kerakli barcha media fayllarni (PNG, MP3, JPG) joylashtiring.
3. `index.html` faylini istalgan brauzerda (Chrome, Safari, Edge) oching.
4. **Deploy**: Loyihani Netlify yoki Vercel-ga yuklash uchun shunchaki asosiy papkani platformaga tashlang.

---

## 💡 AI va Dasturchilar uchun Eslatma
Agar loyihani noldan qayta qurmoqchi bo'lsangiz:
- `gatefold-container` CSS-da `transform-style: preserve-3d` bo'lishi shart.
- Naqshlarning simmetriyasini ta'minlash uchun `gate-back` qismidagi `.laser-cut-pattern` ni `scaleX(-1)` qiling.
- Musiqa tugmasi uchun `requestAnimationFrame` yoki animatsiyali barlar visual feedbackni yaxshilaydi.

---
*Ushbu loyiha muhabbat va professional mahorat bilan tayyorlandi.* 💍✨
