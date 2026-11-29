# Orbit — Vite + React (JavaScript)

Stack: Vite · React 18 · Tailwind 3 · shadcn/ui (Button) · lucide-react · React Router 6 · react-hook-form + zod + @hookform/resolvers.

```bash
npm install
npm run dev
```

## قبل النشر — عدّل روابطك
كل الروابط في `src/config/site.ts` (واتساب، فيسبوك، خمسات، البريد…). حاليًا فيها `CHANGE_ME`.

## ملاحظات
- النصوص العربية/الإنجليزية في `src/i18n/translations.ts`.
- إضافة مكوّن shadcn: `npx shadcn@latest add input` (الإعداد جاهز في components.json).
- عند الاستضافة اجعل الخادم يعيد `index.html` لكل المسارات (SPA fallback) لتعمل صفحة 404 وروابط React Router.
