# Compass School — Prezident maktabiga tayyorlov sayti

React 18 + Vite 5 + Tailwind CSS 4. Ikonkalar — o'zimizning 3D SVG komponent (`src/components/Icon3D.jsx`), tashqi kutubxonasiz.

## Ishga tushirish

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tayyor sayt dist/ papkasiga chiqadi
npm run preview   # build'ni tekshirish
```

`dist/` papkasi allaqachon build qilingan holda zip ichida bor — uni to'g'ridan-to'g'ri istalgan hostingga (Netlify, Vercel, Railway, cPanel) yuklash mumkin.

## Tahrirlash

| Nima | Qayerda |
|---|---|
| Telefon, Telegram, Instagram | `src/data.js` → `CONTACT` (hozir NAMUNA qiymatlar) |
| Barcha matnlar, ro'yxatlar, FAQ | `src/data.js` |
| Ranglar, shriftlar | `src/index.css` → `@theme` |
| Videolar | `public/videos/` (promo.mp4 + 3 ta fan klipi) |
| 3D ikonkalar | `src/components/Icon3D.jsx` — `name`, `theme` (`ember` / `sand` / `slate`), `size` |

## 3D ikonka ishlatish

```jsx
<Icon3D name="sigma" theme="ember" size={64} />
```

Mavjud nomlar: compass, sigma, book, bulb, pin, calendar, clock, users, target, trophy, chart, shield, send, phone, camera, doc, puzzle, globe.
Ota elementga `data-tilt` qo'ysangiz, sichqoncha harakatiga qarab ikonka egiladi.

## Tuzilma

```
src/
  App.jsx
  data.js                 ← barcha kontent
  index.css               ← Tailwind + tema
  components/
    Icon3D.jsx            ← 3D ikonkalar
    Hero.jsx              ← sarlavha, promo video, forma
    LeadForm.jsx          ← 3 bosqichli ariza (forma → Telegram xabar → Rahmat)
    VideoBox.jsx          ← video + jonli taymkod
    Sections.jsx          ← Fanlar, Kimga mos, Nega, Dastur, Format, Ustozlar, Natija, FAQ, Yakuniy forma
    Layout.jsx            ← Header, Footer, mobil sticky tugma
```
