# Chess Telegram Game (Frontend + Bot)

Repo ini berisi:
- **frontend/** → Game catur HTML5 (Chess.js + Chessboard.js).
- **bot-worker/** → Bot Telegram pakai Cloudflare Workers.

## Cara Deploy Frontend
1. Push repo ke GitHub.
2. Buka Cloudflare Dashboard → Pages → Create Project.
3. Connect ke repo → pilih folder `frontend` → deploy.
4. Dapet URL: `https://chess-telegram.pages.dev`

## Cara Deploy Bot
1. `cd bot-worker`
2. Install Wrangler: `npm install -g wrangler`
3. Login: `wrangler login`
4. Deploy: `wrangler publish`
5. Set webhook:
   ```bash
   curl -F "url=https://chess-bot.username.workers.dev/webhook" https://api.telegram.org/botYOUR_BOT_TOKEN/setWebhook
