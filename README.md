# damemiweb.com

Sitio estático servido por **GitHub Pages** (fichero `CNAME`) directamente desde la raíz de
este repositorio. **No hay paso de compilación en el hosting**: lo que hay en
`main` es exactamente lo que se publica.

Por eso el generador de este repositorio reescribe los `.html` *en el sitio* y
el resultado se commitea.

---

## Regla número uno

> Los precios, el número de proyectos, la valoración, el plazo de entrega, la
> cabecera y el pie **no se editan a mano en el HTML**.

Salen de `site.config.json` y de `tools/`, y se propagan con:

```sh
node tools/build.mjs      # reescribe el sitio desde la configuración
node tools/check.mjs      # comprobaciones antes de publicar
```

`build.mjs` es idempotente: ejecutarlo dos veces deja el mismo árbol.

---

## Cómo cambiar algo

| Quiero cambiar… | Toco… | Y luego |
|---|---|---|
| El precio, los proyectos, las reseñas, el plazo, el soporte… | `site.config.json` | `node tools/build.mjs` |
| La cabecera o el pie (los comparten todas las páginas) | `tools/partials.mjs` | `node tools/build.mjs` |
| Un icono | `tools/icons.mjs` | `node tools/build.mjs` |
| La lista de sectores o ciudades | `tools/data.mjs` | `node tools/build.mjs` |
| Las webs del portfolio (`/proyectos`), por sector | `tools/proyectos-data.mjs` y `proyectos.count` en `site.config.json` | `node tools/build.mjs` |
| Las landings de sector generadas (cerrajeros, climatización, pintores…) | `tools/sectores-nuevos.mjs` | `node tools/build.mjs` |
| `/sectores`, `/auditorias`, `/marketing`, `/aviso-legal` | `tools/paginas-nuevas.mjs` | `node tools/build.mjs` |
| El portfolio de la home o la franja "Otros servicios" (y `DESTACADAS`, las webs fijas de la home) | `tools/portfolio.mjs` | `node tools/build.mjs` |
| Las capturas del portfolio de la home | nada: las hace el workflow *Capturas del portfolio* (o `node tools/capturas.mjs` en local, con Playwright) | se commitean solas |
| El contenido local de las páginas de ciudad y sector×ciudad (barrios, municipios, idioma, claves del sector, dudas) | `tools/contenido-local.mjs` | `node tools/build.mjs` |
| Los artículos de "Más artículos" al final de cada post | `tools/blog-relacionados.mjs` | `node tools/build.mjs` |
| El texto propio de una página concreta | ese `.html` | `node tools/build.mjs` |
| Iconos, `theme-color`, manifest, `og:site_name` y la carga diferida de Analytics (el `<head>` común) | `cabeza()` en `tools/partials.mjs` | `node tools/build.mjs` |
| Animaciones comunes (transición entre páginas, barra de progreso, revelados, contadores) | CSS en `headerCSS()` de `tools/partials.mjs` y `initReveal`/`initContadores` en `dmw.js` | `node tools/build.mjs` |

Los ficheros **generados por completo** (no editar a mano): `sitemap.xml`,
`tools/lastmod.json` (fecha real de cada página para el `<lastmod>` del sitemap:
solo avanza cuando cambia el HTML de esa página), la
línea `Sitemap:` de `robots.txt`, `sectores.html`, `auditorias.html`,
`marketing.html`, `aviso-legal.html`, las landings de `tools/sectores-nuevos.mjs`, y dentro de `dmw.js` los bloques
`dmw:config` y `dmw:icons`.

Dentro de las páginas, lo que hay entre marcadores también es generado:

```html
<!--dmw:header--> … <!--/dmw:header-->
<!--dmw:footer--> … <!--/dmw:footer-->
<!--dmw:portfolio--> … <!--/dmw:portfolio-->   (solo en la home)
<!--dmw:otros--> … <!--/dmw:otros-->           (solo en la home)
<!--dmw:proyectos--> … <!--/dmw:proyectos-->   (solo en /proyectos)
<!--dmw:local--> … <!--/dmw:local-->           (páginas de ciudad y sector×ciudad)
<!--dmw:leer--> … <!--/dmw:leer-->             (artículos del blog)
```

---

## Antes de publicar

```sh
node tools/check.mjs
```

Comprueba, y falla si algo no cuadra:

1. Que no queden restos de la oferta antigua ni URLs sin `www`.
2. Que cada página tenga **un solo `<h1>`** y un `canonical` con `www`.
3. Que el `sitemap.xml` no contenga URLs en `noindex` ni URLs sin fichero.
4. Que no haya **enlaces internos ni anclas rotas** (crawl local completo).
5. Que el sitio esté regenerado con la configuración actual
   (`node tools/build.mjs --check`, apto para CI).

Para ver el sitio en local:

```sh
python3 -m http.server 8000
```

---

## Dominio canónico

Todo apunta a `https://www.damemiweb.com`. La redirección 301 de
`damemiweb.com` → `www.damemiweb.com` **no está en `_redirects`**: depende del
hosting y del DNS del dominio. Comprobación:

```sh
curl -sI https://damemiweb.com/ | grep -i '^location'
# location: https://www.damemiweb.com/
```

---

## Redirecciones y cabeceras

GitHub Pages **ignora** `_redirects` y `_headers` (son de Cloudflare Pages, que
también construye el repositorio, pero no atiende el dominio). Las cabeceras de
caché de `_headers`, por tanto, no se aplican en producción.

Para redirigir una URL antigua, añade la regla en `_redirects`: el generador crea
además una página que redirige al instante (`tools/redirecciones.mjs`).

---

## Cambios pendientes de decisión

`site.config.json` → `fase4` guarda dos cambios **implementados y apagados**,
con su razonamiento en el bloque `_fase4`. Activarlos es poner el interruptor a
`true` y ejecutar `node tools/build.mjs`; volver a `false` los deshace.
