# Sabre proxy

Cloudflare Worker проксирует запросы с `https://fatpay.fpdev.pro/v1/sabre`
на `https://scat.api.staging.widepay.dev/sabre`. Вложенные пути и параметры
запроса сохраняются, например `/v1/sabre/orders?id=1` → `/sabre/orders?id=1`.
Метод, тело и заголовки запроса передаются целевому серверу; `Host` определяется
по целевому адресу. Ответ сервера, включая HTTP-редиректы, возвращается клиенту
без автоматического перехода по ним.

## Развёртывание

1. Установите Node.js и Wrangler, авторизуйтесь командой `npx wrangler login`.
2. Выполните `npx wrangler deploy` в этой папке.
3. В Cloudflare Dashboard откройте Worker → **Settings** → **Domains & Routes** →
   **Add** → **Route**. Выберите зону домена и укажите маршрут
   `https://fatpay.fpdev.pro/v1/sabre*`.
4. Убедитесь, что DNS-запись `fatpay.fpdev.pro` проксируется через Cloudflare
   (оранжевое облако).

Маршрут Cloudflare также совпадает с путями вроде `/v1/sabre-other`; Worker
отправляет такие запросы на исходный сервер, не перенаправляя на целевой.
Более специфичные существующие маршруты Cloudflare могут иметь приоритет.
