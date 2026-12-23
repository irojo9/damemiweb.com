/**
 * Dónde trabaja cada cliente del portfolio, para enseñar en cada página de
 * ciudad las webs hechas allí.
 *
 * Regla: solo entra lo que la propia web del cliente dice (dirección, título o
 * zona de servicio). No se deduce del dominio, del nombre ni del prefijo.
 * Recogido en diciembre de 2026 desde los resultados de búsqueda y las capturas.
 *
 * lugar: lo que se lee en la página. paginas: slugs de diseno-web-X donde sale.
 */
export const UBICACIONES = {
  'elfontanerodemadrid.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'fontaneriacalderon.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'jjclimayreformas.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'sonluz-24.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'kaderinstalaciones.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'instalacioneselectricasfernando.com': { lugar: 'Rivas-Vaciamadrid y Madrid', paginas: ['madrid'] },
  'anivalcerrajero24h.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'tecniseguridadanival.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'alvaradoreformas.com': { lugar: 'Getafe', paginas: ['madrid'] },
  'reformasalvaradopizarro.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'reformasyamadrid.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'parquetytarimamadrid.es': { lugar: 'Alcorcón y Madrid', paginas: ['madrid'] },
  'mudanzasytransportesrey.com': { lugar: 'Madrid', paginas: ['madrid'] },
  'jndalitransport.es': { lugar: 'Algete y norte de Madrid', paginas: ['madrid'] },
  'linamarianailsalon.com': { lugar: 'Algete', paginas: ['madrid'] },
  'mamudanzas.com': { lugar: 'Barcelona', paginas: ['barcelona'] },
  'reformasrocla.es': { lugar: 'Mataró y Maresme', paginas: ['barcelona'] },
  'construccionesloal.com': { lugar: 'Sant Joan de Vilatorrada', paginas: ['barcelona'] },
  'vaciadosnelo.com': { lugar: 'Valencia, Castellón y Alicante', paginas: ['valencia', 'alicante'] },
  'construccioneskraft.com': { lugar: 'Alicante', paginas: ['alicante'] },
  'fide13formacion.com': { lugar: 'Málaga', paginas: ['malaga'] },
  'nlreformasypladur.com': { lugar: 'Málaga y Costa del Sol', paginas: ['malaga'] },
  'portesmata.com': { lugar: 'Córdoba y toda Andalucía', paginas: ['cordoba', 'sevilla', 'malaga', 'granada'] },
  'instalacionestomas.com': { lugar: 'Córdoba, Granada y Jaén', paginas: ['cordoba', 'granada'] },
  'ag-reparaciones.com': { lugar: 'Santander y Cantabria', paginas: ['santander'] },
  'reformasintegralescantabria.com': { lugar: 'Cantabria', paginas: ['santander'] },
  'jyareformasintegrales.com': { lugar: 'Santander y El Astillero', paginas: ['santander'] },
  'zone-electric.com': { lugar: 'Vitoria, Santander, A Coruña y Bilbao', paginas: ['vitoria', 'santander', 'a-coruna', 'bilbao'] },
  'gsatsoluciones.com': { lugar: 'Palma y Mallorca', paginas: ['palma'] },
  'qlimpiooutlet.com': { lugar: 'Zaragoza', paginas: ['zaragoza'] },
  'tejadosroberto.com': { lugar: 'Burgos y provincia', paginas: ['burgos'] },
  'reformasrayco.com': { lugar: 'Las Palmas de Gran Canaria', paginas: ['las-palmas'] },
  'adrianoterosalondebelleza.com': { lugar: 'Cangas do Morrazo', paginas: ['vigo'] },

  // Sin página de ciudad propia todavía
  'exactareformas.com': { lugar: 'Lleida', paginas: [] },
  'reformasfjr.com': { lugar: 'Tarragona y Reus', paginas: [] },
  'fontaneroguadalajara.com': { lugar: 'Guadalajara', paginas: [] },
  'cerrajerosred.com': { lugar: 'Huelva', paginas: [] },
  'mudanzasjpm.com': { lugar: 'Langreo (Asturias)', paginas: [] },
  'sibrareparaciones.es': { lugar: 'Lanzarote', paginas: [] },
  'sherrymagen.com': { lugar: 'Jerez de la Frontera', paginas: [] },
  'paradiseinmo.com': { lugar: 'Santa Eulària des Riu (Ibiza)', paginas: [] },
  'diversidadindustrial.com': { lugar: 'O Barco de Valdeorras', paginas: [] }
};
