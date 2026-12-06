/* Service worker do app instalável (v6.10, 05/12/2026).
   Não guarda nada no aparelho: o app sempre vem novo da internet e os dados sempre vêm do banco.
   Só cuida da abertura da página: sem internet, mostra um aviso em vez da tela de erro do navegador.
   Pedidos ao banco (Supabase), fontes e qualquer outra coisa passam direto, sem tocar aqui. */
const SEM_INTERNET = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Track Go: sem internet</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#14181A;color:#F2F2F0;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}
h1{font-size:1.2rem;margin:0 0 8px}p{margin:0 0 20px;color:#B8BDBF}button{background:#F27400;color:#14181A;border:0;border-radius:8px;padding:12px 20px;font:600 1rem system-ui,sans-serif}</style>
</head><body><div><h1>Sem internet</h1><p>O app precisa de internet para mostrar os dados da locadora.<br>Confira o Wi-Fi ou os dados móveis.</p>
<button onclick="location.reload()">Tentar de novo</button></div></body></html>`;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return; // só a abertura da página
  e.respondWith(
    fetch(e.request).catch(() => new Response(SEM_INTERNET, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })),
  );
});
