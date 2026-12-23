/**
 * FASE 3 — Rejilla de portfolio de la home (id="portfolio").
 *
 * Las webs salen de proyectos-data.mjs (lo mismo que /proyectos): son clientes reales, con su nombre y su URL
 * tal y como figuran allí. No se inventa ninguna.
 *
 * Capturas: las genera `node tools/capturas.mjs` (Playwright) en
 * /proyectos-capturas/<dominio>.webp, y el workflow .github/workflows/capturas.yml
 * lo hace solo en GitHub. Si una captura aún no existe, la tarjeta enseña una
 * vista previa diseñada (barra de navegador + nombre del cliente en el color de
 * su sector), nunca un aviso de "pendiente". En cuanto la imagen existe y se
 * ejecuta `node tools/build.mjs`, la tarjeta pasa a mostrarla.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PORTFOLIO } from './proyectos-data.mjs';
import { UBICACIONES } from './ubicaciones.mjs';

export const DIR_CAPTURAS = 'proyectos-capturas';
export const ANCHO = 640;
export const ALTO = 400;

/** Webs que salen siempre en la home, en este orden, antes del reparto por sector. */
export const DESTACADAS = ['fide13formacion.com'];

export const dominio = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Bloques de /proyectos: [{ sector, proyectos:[{nombre,url}] }], desde proyectos-data.mjs */
export function leerProyectos() {
  return PORTFOLIO.map(c => ({
    sector: c.key,
    color: c.color,
    proyectos: c.subs.flatMap(s => s.webs.map(([url, nombre]) => ({ url, nombre })))
  }));
}

/** Selección estable: las primeras de cada bloque, repartidas hasta llegar a n. */
export function seleccion(bloques, n = 9, destacadas = DESTACADAS) {
  const fuera = /autoridadgeo/i;             // marca propia, no es cliente
  const out = [];
  for (const d of destacadas) {
    for (const b of bloques) {
      const p = b.proyectos.find(x => dominio(x.url) === d);
      if (p && out.length < n) out.push({ ...p, sector: b.sector, color: b.color });
    }
  }
  const ya = new Set(out.map(p => p.url));
  const colas = bloques.map(b => ({ sector: b.sector, color: b.color, resto: b.proyectos.filter(p => !fuera.test(p.url) && !ya.has(p.url)) }));
  for (let ronda = 0; out.length < n; ronda++) {
    let algo = false;
    for (const c of colas) {
      if (out.length >= n) break;
      const p = c.resto[ronda];
      if (!p) continue;
      out.push({ ...p, sector: c.sector, color: c.color });
      algo = true;
    }
    if (!algo) break;
  }
  return out;
}

/** Colores de los rótulos de la calle, en rotación: [fondo, letra]. */
const ROTULOS = [['#FFD02F', '#0A1230'], ['#0A1230', '#FFFFFF'], ['#FFFFFF', '#1347CC'], ['#C8202F', '#FFFFFF']];

/** Cada web es un escaparate: rótulo con el nombre, toldo y la captura en la luna. */
export function tarjetas(root, items) {
  return items.map((p, i) => {
    const dom = dominio(p.url);
    const [fondo, letra] = ROTULOS[i % ROTULOS.length];
    const alt = `Captura de la página web de ${p.nombre}, ${p.sector.toLowerCase()}`;
    const medio = fs.existsSync(path.join(root, DIR_CAPTURAS, dom + '.webp'))
      ? `<img src="/${DIR_CAPTURAS}/${dom}.webp" alt="${esc(alt)}" width="${ANCHO}" height="${ALTO}"${i > 3 ? ' loading="lazy"' : ''} decoding="async"/>`
      : `<span class="esc-sin">${esc(dom)}</span>`;
    return `      <li><a href="${p.url}" target="_blank" rel="noopener" class="esc" style="--r:${fondo};--t:${letra}">
        <span class="esc-rot">${esc(p.nombre)}</span>
        <span class="esc-luna">${medio}</span>
        <span class="esc-pie">${esc(p.sector)} <b>Ver web</b></span>
      </a></li>`;
  }).join('\n');
}

/** Escaparate suelto para el hero de las paginas de ciudad y de sector. */
const TOLDO = `linear-gradient(#000 0 0) 0 0/100% 15px no-repeat,radial-gradient(circle 11px at 11px 0,#000 96%,#0000) 0 15px/22px 11px repeat-x`;
const ESCAPARATE_CSS = `<style>
.hero{background:#1347CC!important;border-color:#1347CC!important}
.hero h1,.hero h1 *{color:#fff}.hero h1 em{color:#FFD02F}
.hero :is(p,strong,.eyebrow,.pnote,.price-note,.pbig,.price-big,.price-main,.hsl,.hsn,.hs-l,.hs-n,.hf,.bg,.btn-g,.btn-ghost,.btn-outline){color:#fff!important}
.hero :is(.prow,.price-row,.hstats,.hero-stats,.hs,.bg,.btn-g,.btn-ghost,.btn-outline){border-color:rgba(255,255,255,.4)!important}
.dmw-esc{display:block;text-decoration:none;color:#fff;max-width:520px;width:100%;justify-self:end;font-family:'DM Sans',system-ui,sans-serif}
.dmw-esc-rot{display:block;text-align:center;padding:18px 16px;background:#FFD02F;color:#0A1230;font:700 23px/1.1 'Archivo','Archivo Reserva',Arial,sans-serif;letter-spacing:-.015em;border-radius:6px 6px 0 0}
.dmw-esc-luna{position:relative;display:block;border:solid #0A1230;border-width:0 10px 10px;overflow:hidden;background:#fff}
.dmw-esc-luna::before{content:'';position:absolute;z-index:1;inset:0 -10px auto;height:26px;background:repeating-linear-gradient(90deg,#C8202F 0 22px,#fff 22px 44px);-webkit-mask:${TOLDO};mask:${TOLDO}}
.dmw-esc img{display:block;width:100%;height:auto;padding-top:15px}
.dmw-esc-pie{display:flex;justify-content:space-between;gap:12px;padding-top:12px;font-size:15px}.dmw-esc-pie b{text-decoration:underline;text-underline-offset:3px}
@media(max-width:900px){.dmw-esc{justify-self:start}}
</style>`;

/* Que web se ensena en cada oficio. Donde no hay captura del mismo oficio rota
   entre todas: el pie dice de que sector es, sin hacerla pasar por otra cosa. */
const POR_OFICIO = [
  [/fontaner/, ['elfontanerodemadrid.com', 'fontaneriacalderon.com']],
  [/reformas|pintores|tejados/, ['construccioneskraft.com']],
  [/mudanzas|portes|vaciados|taxis/, ['mamudanzas.com']],
  [/peluquer|estetica/, ['adrianoterosalondebelleza.com']],
  [/academias|coaches|abogados|psicologos|dentistas|nutricionistas|fotografos/, ['fide13formacion.com']],
  [/electricistas|cerrajeros|talleres|climatizacion|reparaciones/, ['elfontanerodemadrid.com']]
];
const GENERALES = ['elfontanerodemadrid.com', 'fide13formacion.com', 'mamudanzas.com', 'construccioneskraft.com', 'adrianoterosalondebelleza.com', 'fontaneriacalderon.com'];

export function escaparate(html, file, root) {
  if (!/^(web|diseno-web)-/.test(file)) return html;
  const marca = /<!--dmw:escaparate-->[\s\S]*?<!--\/dmw:escaparate-->/;
  const cajas = [
    /<div class="hvis">\s*<svg[\s\S]*?<\/svg>\s*<\/div>/,
    /<div class="hero-img">\s*<svg[\s\S]*?<\/svg>\s*<\/div>/,
    /<div class="hero-vis">\s*<div class="hero-vis-num">[\s\S]*?<\/div>\s*<div class="hero-vis-txt">[\s\S]*?<\/div>\s*<\/div>/
  ];
  const re = [marca, ...cajas].find(r => r.test(html));
  if (!re) return html;
  const propias = POR_OFICIO.find(([r]) => r.test(file));
  const hay = (propias ? propias[1] : GENERALES).filter(d => fs.existsSync(path.join(root, DIR_CAPTURAS, d + '.webp')));
  // Si algún cliente trabaja en la ciudad de la página, se enseña ese.
  const deAqui = hay.filter(d => UBICACIONES[d]?.paginas.some(c => file.endsWith(`-${c}.html`)));
  const lista = deAqui.length ? deAqui : hay;
  const n = [...file].reduce((a, c) => a + c.charCodeAt(0), 0);
  const dom = lista[n % lista.length];
  const web = leerProyectos().flatMap(b => b.proyectos.map(p => ({ ...p, sector: b.sector }))).find(p => dominio(p.url) === dom);
  if (!web) return html;
  return html.replace(re, () => `<!--dmw:escaparate-->${ESCAPARATE_CSS}<a class="dmw-esc" href="${web.url}" target="_blank" rel="noopener"><span class="dmw-esc-rot">${esc(web.nombre)}</span><span class="dmw-esc-luna"><img src="/${DIR_CAPTURAS}/${dom}.webp" alt="${esc(`Página web de ${web.nombre}, cliente de Dame mi web`)}" width="${ANCHO}" height="${ALTO}" decoding="async"/></span><span class="dmw-esc-pie">Cliente real · ${esc(web.sector)} <b>Ver web</b></span></a><!--/dmw:escaparate-->`);
}

/** La calle de escaparates de la home. Los estilos están en index.html. */
export function seccion(cfg, root) {
  const items = seleccion(leerProyectos(), 9);
  const total = leerProyectos().reduce((n, b) => n + b.proyectos.length, 0);
  return `<!-- PORTFOLIO — WEBS DE CLIENTES -->
<section id="portfolio">
  <div class="w calle-cab">
    <h2>Webs que ya están online</h2>
    <a href="/proyectos">Ver los ${total} proyectos</a>
    <div class="calle-nav" hidden><button type="button" data-paso="-1" aria-label="Escaparates anteriores">←</button><button type="button" data-paso="1" aria-label="Escaparates siguientes">→</button></div>
  </div>
  <ul class="calle" tabindex="0" aria-label="Webs de clientes">
${tarjetas(root, items)}
  </ul>
</section>`;
}

/** Franja "Otros servicios": las ofertas secundarias salen de la home. */
export function otrosServicios(cfg, icon) {
  const item = (href, ico, titulo, texto, externo) => `      <a href="${href}"${externo ? ' target="_blank" rel="noopener"' : ''} class="os-card">
        <span class="os-ico">${icon(ico, { size: 22 })}</span>
        <span class="os-t">${esc(titulo)}</span>
        <span class="os-d">${esc(texto)}</span>
      </a>`;
  return `<!-- OTROS SERVICIOS -->
<section id="otros-servicios">
  <div class="w">
    <h2>Si necesitas algo más</h2>
    <div class="os-grid">
${item('/auditorias', 'search', 'Auditorías', `Auditoría SEO por ${cfg.auditoriaSeo.priceFull} y auditoría de redes por ${cfg.auditoriaRrss.priceFull}. Informe PDF con plan de acción.`)}
${item('/marketing', 'chart', 'Marketing mensual', `Gestión de redes desde ${cfg.rrss.priceFull} y campañas de pago desde ${cfg.campanas.priceFull} de gestión. Sin permanencia.`)}
${item('https://www.autoridadgeo.com', 'sparkles', 'AutoridadGEO', 'Nuestro servicio hermano para que los asistentes de IA con búsqueda encuentren y citen tu marca.', true)}
    </div>
  </div>
</section>`;
}

/**
 * Listado completo de /proyectos, generado desde proyectos-data.mjs.
 * Conserva el marcado de siempre:
 * <div class="sect-block"> por categoría y <a class="pcard"> por web.
 */
export function listadoProyectos(PORTFOLIO) {
  const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const subs = PORTFOLIO.flatMap(c => c.subs);
  const saltos = subs.map(s => `<a href="#${slug(s.nombre)}" class="filter-btn">${esc(s.nombre)} <span class="jump-n">${s.webs.length}</span></a>`).join('\n      ');
  const bloques = PORTFOLIO.map(c => {
    const total = c.subs.reduce((n, s) => n + s.webs.length, 0);
    const grupos = c.subs.map(s => `      <div class="sub-block" id="${slug(s.nombre)}">
        <div class="sub-head">
          <h2 class="sub-title">${esc(s.nombre)}</h2>
          <span class="sub-count">${s.webs.length} ${s.webs.length === 1 ? 'web' : 'webs'}</span>${s.landing ? `
          <a href="/${s.landing}" class="sub-link">Web para tu negocio →</a>` : ''}
        </div>
        <div class="proj-grid">
${s.webs.map(([url, nombre]) => `          <a href="${url}" target="_blank" rel="noopener" class="pcard"><span class="pcard-name">${esc(nombre)}</span><span class="pcard-arrow">↗</span></a>`).join('\n')}
        </div>
      </div>`).join('\n');
    return `    <!-- ${c.key.toUpperCase()} -->
    <div class="sect-block">
      <div class="sect-block-head">
        <div class="sect-dot" style="background:${c.color}"></div>
        <div class="sect-block-title">${esc(c.key)}</div>
        <div class="sect-block-count">${total} proyectos</div>
      </div>
${grupos}
    </div>`;
  }).join('\n\n');

  return `
<style>
.jump{padding:36px 0 0}
.jump .filters{padding:0;justify-content:flex-start}
.jump-n{font-size:11px;opacity:.6;margin-left:3px}
.sub-block{margin:0 0 28px;scroll-margin-top:90px}
.sub-head{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 14px;margin:0 0 12px}
.sub-title{font-family:var(--sans);font-size:14px;font-weight:600;color:var(--ink);letter-spacing:.01em}
.sub-count{font-size:12px;color:var(--mist)}
.sub-link{font-size:12px;font-weight:500;color:#1347CC;margin-left:auto}
.sub-link:hover{text-decoration:underline}
</style>
<div class="jump">
  <div class="w">
    <div class="filters" role="navigation" aria-label="Sectores del portfolio">
      ${saltos}
    </div>
  </div>
</div>
<section>
  <div class="w">

${bloques}

  </div>
</section>`;
}
