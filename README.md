# ProRoom — сайт + админка (Москва)

Проект на **Next.js + Prisma + NextAuth**.

⚠️ Это **не статический** сайт (есть API, авторизация, база данных). Для продакшена используйте **Vercel**.

## Возможности
- Публичный сайт: `/` и `/contacts` (форма заявки)
- Telegram-уведомления о заявках (через бота)
- Авторизация/регистрация (NextAuth Credentials)
- Восстановление пароля по email (опционально, если настроен SMTP)
- Админка (только роль ADMIN):
  - `/admin/leads` — заявки + статусы
  - `/admin/portfolio` — портфолио
  - `/admin/reviews` — отзывы
  - `/admin/users` — пользователи (роли)

## Быстрый старт (локально)
1) Скопируйте `.env.example` → `.env` и заполните минимум:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`
   - (рекомендуется) `ADMIN_EMAIL` / `ADMIN_PASSWORD`
   - (опционально) SMTP для reset password

2) Установить зависимости:
```bash
npm i
```

3) Prisma (локально):
```bash
npx prisma migrate dev
```

4) Запуск:
```bash
npm run dev
```

## Деплой на Vercel (чтобы “загрузил в GitHub → импортировал в Vercel → работает”)

### 1) Сделайте облачную Postgres БД (рекомендуется Neon)
Создайте базу и скопируйте connection string → это будет `DATABASE_URL`.

### 2) GitHub → Vercel
1) Залейте проект в GitHub
2) В Vercel: **New Project** → Import repo

### 3) Добавьте ENV переменные в Vercel
Vercel → Project → **Settings → Environment Variables**:
- `DATABASE_URL`
- `NEXTAUTH_SECRET` (любой длинный случайный секрет)
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `ADMIN_EMAIL` (например `kirillraeh002@gmail.com`)
- `ADMIN_PASSWORD` (любой пароль, который хотите для админки)

### 4) Deploy
Готово.

✅ В этом проекте `npm run build` включает:
- `prisma generate`
- `prisma migrate deploy`
- **авто-создание админа** (если заданы `ADMIN_EMAIL` и `ADMIN_PASSWORD`)

То есть после деплоя можно сразу зайти:
- `/auth/login` → логин/пароль из ENV
- `/admin/leads`

## Telegram (как получить chat_id)
1) Напишите боту `/start`
2) Откройте:
`https://api.telegram.org/bot<BOT_TOKEN>/getUpdates`
3) Возьмите `chat.id` из ответа и вставьте в `TELEGRAM_CHAT_ID`
