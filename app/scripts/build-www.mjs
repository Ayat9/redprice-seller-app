// Приложение открывает https://red-price.kz/seller (server.url в capacitor.config.json).
// В www/ — только запасная страница на случай, если нет интернета.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const www = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'www')
fs.rmSync(www, { recursive: true, force: true })
fs.mkdirSync(www, { recursive: true })
fs.writeFileSync(path.join(www, 'index.html'), `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Redprice Seller</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 -apple-system,system-ui,sans-serif;color:#0f172a;background:#fff;text-align:center;padding:24px}b{display:inline-block;background:#CC1613;color:#fff;font:800 22px system-ui;padding:8px 14px;border-radius:10px;margin-bottom:16px}button{margin-top:16px;border:0;border-radius:12px;background:#CC1613;color:#fff;font:600 16px system-ui;padding:12px 22px}</style></head>
<body><div><b>Redprice Seller</b><p>Нет подключения к интернету.<br>Проверьте связь и попробуйте снова.</p><button onclick="location.href='https://red-price.kz/seller'">Повторить</button></div></body></html>`)
console.log('www ready (fallback page), app opens https://red-price.kz/seller')
