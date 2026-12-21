/**
 * Redirecciones que funcionan en GitHub Pages.
 *
 * El dominio lo sirve GitHub Pages, que ignora `_redirects`. Por cada regla 301
 * de ese fichero se genera una página que redirige al instante; Google trata un
 * meta refresh de 0 segundos como una redirección permanente.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { site } = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));

/** Reglas de `_redirects`, con el fichero que atiende cada URL de origen. */
export function redirecciones() {
  return fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8')
    .split('\n')
    .filter(l => l.startsWith('/'))
    .map(l => {
      const [origen, destino] = l.trim().split(/\s+/);
      const base = origen.slice(1);
      // Si ya hay una carpeta con ese nombre, la URL la atiende su index.html.
      const esCarpeta = fs.existsSync(path.join(ROOT, base)) && fs.statSync(path.join(ROOT, base)).isDirectory();
      return { origen, destino, fichero: base + (esCarpeta ? '/index.html' : '.html') };
    });
}

export function paginaRedireccion(destino) {
  const url = site.domain + destino;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8"/>
<title>Página movida | damemiweb</title>
<link rel="canonical" href="${url}"/>
<script>location.replace('${destino}'+location.search+location.hash)</script>
<meta http-equiv="refresh" content="0; url=${destino}"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
</head>
<body>
<p>Esta página se ha movido. <a href="${destino}">Ir a la página nueva</a></p>
</body>
</html>
`;
}
