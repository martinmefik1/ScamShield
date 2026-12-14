# ScamShield

ScamShield — PWA для предварительной проверки подозрительных сообщений, ссылок и российских телефонных номеров.

## Текущая архитектура

- Frontend: GitHub Pages.
- Authentication + PostgreSQL: Supabase.
- AI / threat-intelligence API: Cloudflare Worker.
- Публичный браузерный ключ Supabase — только publishable key. Secret/service_role key нельзя помещать в frontend.
- Текст проверяемых сообщений не записывается в базу по умолчанию.

## Подключение Supabase (бесплатный старт)

1. Создай проект на https://supabase.com/dashboard. Выбери Free.
2. Открой SQL Editor → New query.
3. Скопируй и выполни содержимое файла `supabase/schema.sql`. Он создаёт таблицу профилей, включает RLS и создаёт профиль при регистрации.
4. Открой Project Settings → API Keys. Скопируй Project URL и Publishable key (ключ формата `sb_publishable_...`). Старый anon key также поддерживается Supabase, но предпочтителен publishable key.
5. Открой файл `config.js` в GitHub и заполни:
   - `SUPABASE_URL` — Project URL;
   - `SUPABASE_PUBLISHABLE_KEY` — Publishable key;
   - `AI_API_URL` — URL развернутого Cloudflare Worker без завершающего слеша.
6. В Supabase → Authentication → URL Configuration добавь Site URL:
   `https://martinmefik1.github.io/ScamShield/`
   В Redirect URLs добавь этот же адрес.
7. В Cloudflare Worker добавь переменные окружения (через Secrets):
   - `SUPABASE_URL` — тот же Project URL;
   - `SUPABASE_PUBLISHABLE_KEY` — тот же Publishable key.
8. Разверни Worker заново. В `worker/wrangler.toml` уже указан разрешённый origin GitHub Pages.

После этого регистрация и вход по email/паролю будут доступны. Если включено подтверждение email, пользователь должен подтвердить адрес по письму перед входом.

## Безопасность

- Проверка в интерфейсе недоступна без действующей Supabase-сессии.
- Worker дополнительно проверяет Bearer-токен через Supabase Auth для каждого POST-запроса анализа и отправки жалобы.
- RLS разрешает пользователю читать и обновлять только собственный профиль.
- Не добавляй Supabase Secret key / service_role key в `config.js`, HTML или любой другой файл GitHub Pages.
- Сообщения, номера и ссылки не сохраняются в таблице профилей. Для истории проверок потребуется отдельное согласие и отдельная политика хранения/удаления.

## Ограничения бесплатного тарифа

Supabase Free — хороший вариант для MVP, но это не обещание «бесплатно навсегда»: действуют квоты, а проекты с низкой активностью могут быть приостановлены. Проверь актуальные условия перед запуском для широкой аудитории.

## Проверка

Проверь:
- регистрация нового email;
- письмо подтверждения (если включено);
- вход и выход;
- попытка вызвать Worker без Bearer-токена должна вернуть HTTP 401;
- попытка вызвать Worker с действующей сессией должна проходить проверку авторизации;
- пользователь A не должен читать профиль пользователя B.

ScamShield не гарантирует обнаружение всех видов мошенничества и не заменяет проверку личности отправителя через официальный канал.


## Email authentication setup

The frontend now supports:
- Email + password signup with two matching password fields (minimum 8 characters).
- Email OTP verification after signup.
- Password reset by email OTP, followed by two matching new-password fields.
- Login is required before message analysis.

Supabase Auth dashboard configuration still needs to be completed:
1. In Authentication → Providers → Email, keep email confirmations enabled.
2. In Authentication → Email Templates → Confirm signup, use the HTML from `supabase/email-templates/signup.html`. The template must contain `{{ .Token }}` (not only a confirmation link) so the user receives a numeric OTP.
3. In Authentication → Email Templates → Reset Password, use `supabase/email-templates/recovery.html`, also containing `{{ .Token }}`.
4. Set the minimum password length to 8 in the Auth password policy settings.
5. Configure custom SMTP for delivery to arbitrary users. Supabase's built-in SMTP is restricted to pre-authorized team addresses and is not production email delivery.
6. Set the site's allowed redirect URLs to the GitHub Pages URL.

Do not add a Supabase service-role key to this repository. Only the publishable key belongs in the browser configuration.
