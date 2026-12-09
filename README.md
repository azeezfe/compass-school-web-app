# Compass School — Prezident maktabiga tayyorlov sayti

React 18 + Vite 5 + Tailwind CSS 4. Ikonkalar — o'zimizning 3D SVG komponent (`src/components/Icon3D.jsx`), tashqi kutubxonasiz.

## Ishga tushirish

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tayyor sayt dist/ papkasiga chiqadi
npm run preview   # build'ni tekshirish
```

`npm run build` dan keyin `dist/` papkasini istalgan hostingga (Netlify, Vercel, cPanel) yuklang.
**Muhim:** build'dan oldin `.env` fayl bo'lishi shart — aks holda forma bazaga yozmaydi.

- Sayt: `https://domeningiz.uz/`
- Admin panel: `https://domeningiz.uz/admin.html`

## Supabase ulash (bir marta)

1. [supabase.com](https://supabase.com) da yangi loyiha oching.
2. **SQL Editor** → `supabase/schema.sql` faylini to'liq joylab **Run** bosing. Bu `leads` va `admins` jadvallarini va xavfsizlik qoidalarini yaratadi.
3. **Project Settings → API** dan `Project URL` va `anon public` kalitni oling. `.env.example` ni `.env` deb nusxalab, ikkalasini yozing.
   (Vercel/Netlify'da shu ikki o'zgaruvchini hosting sozlamalarida "Environment Variables" ga kiriting.)
4. **Authentication → Users → Add user**: administrator emaili va paroli ("Auto Confirm User" belgilang).
5. SQL Editor'da shu foydalanuvchini admin qiling:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'admin@compass.uz';
   ```
6. **Authentication → Sign In / Providers** da "Allow new users to sign up" ni o'chirib qo'ying (begonalar ro'yxatdan o'tmasin).

### Xavfsizlik
- Saytdagi mijoz faqat **yangi ariza qo'sha oladi** — hech kimning ma'lumotini o'qiy olmaydi.
- Leadlarni faqat `admins` jadvalidagi foydalanuvchilar ko'radi, tahrirlaydi va o'chiradi.
- `anon` kalit ochiq bo'lishi normal holat; `service_role` kalitni hech qachon saytga qo'ymang.

## Forma (2 bosqich)

1. Farzand: yoshi, sinfi, ingliz tili darajasi, ismi (ixtiyoriy)
2. Ota-ona: ismi, **shahri (o'zi yozadi, takliflar chiqadi)**, qulay format, telefon, qayerdan eshitgani, izoh
3. "Arizangiz qabul qilindi" + Telegram'da yozish tugmasi

## Admin panel (`admin.html`)

- Email + parol bilan kirish
- Statistika: jami, bugungi, ishlanmagan, testga yozilgan, o'qishga yozilgan
- Qidiruv (ism, telefon, shahar), holat va sana bo'yicha filtr, eng ko'p shaharlar
- Yangi lead tushsa sahifa yangilanmasdan darhol chiqadi
- Lead kartasi: qo'ng'iroq / Telegram tugmasi, holatini o'zgartirish, admin izohi, o'chirish
- Excel'ga (CSV) yuklab olish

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
    LeadForm.jsx          ← 2 bosqichli ariza → Supabase'ga yozadi
  lib/supabase.js         ← Supabase ulanishi
  admin/Admin.jsx         ← admin panel
admin.html                ← admin panel sahifasi
supabase/schema.sql       ← baza jadvallari va xavfsizlik
    VideoBox.jsx          ← video + jonli taymkod
    Sections.jsx          ← Fanlar, Kimga mos, Nega, Dastur, Format, Ustozlar, Natija, FAQ, Yakuniy forma
    Layout.jsx            ← Header, Footer, mobil sticky tugma
```
