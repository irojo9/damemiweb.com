/**
 * "Más artículos": tres o cuatro artículos relacionados al final de cada post.
 *
 * Por qué existe: varios artículos solo recibían el enlace del índice del
 * blog, y Google rastrea y valora menos una página a la que casi nada enlaza.
 * Este mapa reparte enlaces por tema y garantiza que cada artículo reciba al
 * menos tres desde otros posts (lo comprueba tools/check.mjs). Los títulos se leen del <h1> de cada artículo.
 *
 * Se inserta entre <!--dmw:leer--> y <!--/dmw:leer-->, antes del pie.
 * Lo genera tools/build.mjs; no editar en el HTML.
 */
export const RELACIONADOS = {
  'como-aparecer-en-google-negocio': ['ficha-google-negocio-sin-local', 'palabras-clave-negocios-locales', 'cuanto-tarda-posicionarse-web-google', 'google-business-profile-negocios-locales'],
  'como-pedir-resenas-clientes': ['google-business-profile-negocios-locales', 'ficha-google-negocio-sin-local', 'whatsapp-business-negocios', 'conseguir-clientes-online-fontanero'],
  'conseguir-clientes-online-fontanero': ['pagina-web-fontaneros-electricistas-gremios', 'google-ads-autonomos-cuando-compensa', 'ficha-google-negocio-sin-local'],
  'cuanto-cuesta-pagina-web-autonomos': ['presupuesto-pagina-web-que-debe-incluir', 'dominio-com-o-es-cual-elegir', 'kit-digital-2026-pagina-web', 'pagina-web-fontaneros-electricistas-gremios'],
  'cuanto-tarda-posicionarse-web-google': ['palabras-clave-negocios-locales', 'google-ads-autonomos-cuando-compensa', 'seo-local-guia-autonomos-2026', 'como-aparecer-en-google-negocio'],
  'dominio-com-o-es-cual-elegir': ['cuanto-cuesta-pagina-web-autonomos', 'presupuesto-pagina-web-que-debe-incluir', 'wordpress-vs-web-a-medida-autonomos'],
  'errores-seo-pequenos-negocios': ['palabras-clave-negocios-locales', 'velocidad-web-clientes-perdidos', 'que-es-geo-seo-inteligencia-artificial'],
  'ficha-google-negocio-sin-local': ['google-business-profile-negocios-locales', 'como-pedir-resenas-clientes', 'seo-local-guia-autonomos-2026', 'como-aparecer-en-google-negocio'],
  'fotos-profesionales-negocio-movil': ['instagram-para-negocios-locales', 'tiktok-negocios-locales-2026', 'textos-web-que-venden-negocios-locales'],
  'google-ads-autonomos-cuando-compensa': ['marketing-digital-autonomos-sin-presupuesto', 'cuanto-tarda-posicionarse-web-google', 'palabras-clave-negocios-locales', 'conseguir-clientes-online-fontanero'],
  'google-business-profile-negocios-locales': ['ficha-google-negocio-sin-local', 'como-pedir-resenas-clientes', 'seo-local-guia-autonomos-2026', 'como-aparecer-en-google-negocio'],
  'instagram-para-negocios-locales': ['tiktok-negocios-locales-2026', 'por-que-necesitas-web-aunque-tengas-instagram', 'marketing-digital-autonomos-sin-presupuesto', 'fotos-profesionales-negocio-movil'],
  'kit-digital-2026-pagina-web': ['cuanto-cuesta-pagina-web-autonomos', 'presupuesto-pagina-web-que-debe-incluir', 'web-barata-vs-web-profesional'],
  'marketing-digital-autonomos-sin-presupuesto': ['google-ads-autonomos-cuando-compensa', 'tiktok-negocios-locales-2026', 'whatsapp-business-negocios', 'por-que-necesitas-web-aunque-tengas-instagram'],
  'pagina-web-fontaneros-electricistas-gremios': ['conseguir-clientes-online-fontanero', 'ficha-google-negocio-sin-local', 'dominio-com-o-es-cual-elegir', 'whatsapp-business-negocios'],
  'palabras-clave-negocios-locales': ['seo-local-guia-autonomos-2026', 'textos-web-que-venden-negocios-locales', 'errores-seo-pequenos-negocios', 'cuanto-tarda-posicionarse-web-google'],
  'por-que-necesitas-web-aunque-tengas-instagram': ['instagram-para-negocios-locales', 'tiktok-negocios-locales-2026', 'que-debe-tener-web-autonomo-2026'],
  'presupuesto-pagina-web-que-debe-incluir': ['cuanto-cuesta-pagina-web-autonomos', 'dominio-com-o-es-cual-elegir', 'kit-digital-2026-pagina-web', 'wordpress-vs-web-a-medida-autonomos'],
  'que-debe-tener-web-autonomo-2026': ['dominio-com-o-es-cual-elegir', 'textos-web-que-venden-negocios-locales', 'velocidad-web-clientes-perdidos'],
  'que-es-geo-seo-inteligencia-artificial': ['seo-local-guia-autonomos-2026', 'palabras-clave-negocios-locales', 'errores-seo-pequenos-negocios'],
  'senales-web-pierde-clientes': ['velocidad-web-clientes-perdidos', 'textos-web-que-venden-negocios-locales', 'web-barata-vs-web-profesional', 'que-debe-tener-web-autonomo-2026'],
  'seo-local-guia-autonomos-2026': ['palabras-clave-negocios-locales', 'ficha-google-negocio-sin-local', 'google-ads-autonomos-cuando-compensa', 'que-es-geo-seo-inteligencia-artificial'],
  'textos-web-que-venden-negocios-locales': ['palabras-clave-negocios-locales', 'fotos-profesionales-negocio-movil', 'senales-web-pierde-clientes', 'que-es-geo-seo-inteligencia-artificial'],
  'tiktok-negocios-locales-2026': ['instagram-para-negocios-locales', 'marketing-digital-autonomos-sin-presupuesto', 'fotos-profesionales-negocio-movil', 'por-que-necesitas-web-aunque-tengas-instagram'],
  'velocidad-web-clientes-perdidos': ['senales-web-pierde-clientes', 'wordpress-vs-web-a-medida-autonomos', 'errores-seo-pequenos-negocios'],
  'web-barata-vs-web-profesional': ['presupuesto-pagina-web-que-debe-incluir', 'kit-digital-2026-pagina-web', 'pagina-web-fontaneros-electricistas-gremios', 'que-debe-tener-web-autonomo-2026'],
  'whatsapp-business-negocios': ['como-pedir-resenas-clientes', 'marketing-digital-autonomos-sin-presupuesto', 'tiktok-negocios-locales-2026'],
  'wordpress-vs-web-a-medida-autonomos': ['dominio-com-o-es-cual-elegir', 'web-barata-vs-web-profesional', 'presupuesto-pagina-web-que-debe-incluir', 'senales-web-pierde-clientes']
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** titulo(slug) devuelve el título del artículo, o null si no existe. */
export function bloqueRelacionados(slug, titulo) {
  const rel = (RELACIONADOS[slug] || []).map(s => [s, titulo(s)]).filter(([, t]) => t);
  if (!rel.length) return null;
  return `<style>
/* Enlaces dentro del texto: subrayados, para que no dependan solo del color. */
:is(p,li)>a:not([class]):not([style]):not(:is(header,footer,nav,.dmw-ft,.dmw-mob,.related) *){text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.dmw-leer{max-width:740px;margin:48px auto;padding:28px 24px;background:#F2F5FC;border-radius:12px;font-family:var(--sans,'DM Sans',system-ui,sans-serif)}
.dmw-leer h2{font-family:var(--serif,'Archivo','Archivo Reserva',Arial,sans-serif);font-size:24px;font-weight:600;color:#0A1230;margin:0 0 16px}
.dmw-leer ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.dmw-leer a{display:block;padding:16px 20px;border:1px solid #D9E0F0;border-radius:12px;background:#fff;color:#0A1230;font-size:16px;font-weight:500;line-height:1.4;text-decoration:none;transition:border-color .15s,color .15s}
.dmw-leer a::after{content:' →';color:#1347CC}
.dmw-leer a:hover{border-color:#1347CC;color:#1347CC}
</style>
<nav class="dmw-leer" aria-labelledby="leer-t">
  <h2 id="leer-t">Más artículos</h2>
  <ul>
    ${rel.map(([s, t]) => `<li><a href="/blog/${s}">${esc(t)}</a></li>`).join('\n    ')}
  </ul>
</nav>`;
}
