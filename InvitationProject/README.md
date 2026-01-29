# Wedding Invitation Project

A modern, interactive, multilingual wedding invitation web application featuring a 3D gatefold opening animation.

## Features

- **3D Gatefold Animation:** Interactive opening experience with CSS 3D transforms.
- **Multilingual Support:** Dynamic switching between Uzbek (UZ), Russian (RU), and English (EN).
- **Centralized Configuration:** Easily update names, dates, and times in a single configuration block.
- **Dynamic Date Formatting:** Automatically formats dates and weekdays based on the selected language using `Intl.DateTimeFormat`.
- **Background Music:** Toggleable background music with auto-play handling.
- **Responsive Design:** Optimized for mobile and desktop screens.

## Project Structure

- `index.html`: Main structure (contains IDs for dynamic content).
- `style.css`: Styles, Layout, and Animations.
- `script.js`: Configuration, Logic, and Translations.
- `assets/`: Contains images (`bg.jpg`, `gul.png`, `filigree-pattern.png`) and audio (`music.mp3`).

## 3. Configuration (How to Update)

All main data (names, date, time) is centralized in `script.js`. You do NOT need to edit HTML for these.

Open `script.js` and edit the `weddingConfig` object at the top:

```javascript
const weddingConfig = {
    // 1. Couple Initials (Top of card)
    couple: {
        first: "M",  // Groom
        second: "M"  // Bride
    },

    // 2. Wedding Date (Year, MonthIndex, Day, Hour, Minute)
    // NOTE: Month is 0-indexed (0=Jan, 9=Oct, 10=Nov)
    date: new Date(2025, 9, 25, 18, 0), 

    // 3. Default Language
    defaultLang: 'uz' 
};
```

### Changing Texts (Translations)
To change the greeting or main body text, edit the `translations` object in `script.js`.

## Deployment

Simply upload all files to any static hosting service (GitHub Pages, Vercel, Netlify, or standard web host).

## Credits
Fonts: Google Fonts (Great Vibes, Cormorant Garamond, Alice, Pinyon Script).
Icons: Standard Unicode emojis.
