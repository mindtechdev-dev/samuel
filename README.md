# samiruiz.com — Astro

## Probar en tu ordenador
1. Instala Node.js 20+ (https://nodejs.org)
2. En esta carpeta: `npm install` y luego `npm run dev` → abre http://localhost:4321

## Publicar en Vercel
1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → Add New → Project → importa el repo. Vercel detecta Astro solo. Deploy.
3. En Settings → Domains añade samiruiz.com y cambia los DNS donde compraste el dominio.

## Formularios (contacto y newsletter)
Usa Formspree (gratis hasta 50 envíos/mes):
1. Crea cuenta en https://formspree.io y crea 2 formularios: "Contacto" y "Newsletter".
2. Pega sus URLs en `src/data/site.ts` (formContacto y formNewsletter).
Los mensajes y correos de suscriptores te llegarán a tu email.

## Escribir un artículo nuevo
Crea un archivo `.md` en `src/content/blog/` copiando el formato de uno existente. Pon la imagen en `public/img/blog/`.

## Libros
Edita `src/data/libros.ts`. Puedes cambiar el enlace "buy" por tu enlace de afiliado de Amazon.

## Videos
Se leen solos del canal de YouTube cada vez que se publica el sitio. Para refrescarlos sin tocar nada,
crea en Vercel un Deploy Hook y llámalo una vez al día (por ejemplo con cron-job.org).

## Redes
Actualiza los enlaces de Facebook y Telegram en `src/data/site.ts`.
