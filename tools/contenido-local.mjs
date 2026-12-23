/**
 * Contenido propio de cada landing de ciudad y de sector×ciudad.
 *
 * Por qué existe: las plantillas de ciudad y de sector×ciudad compartían
 * entre el 66% y el 83% del texto, con riesgo de que Google las trate como
 * páginas puerta (doorway pages). Este bloque añade a cada una información
 * que solo vale para ESA combinación: zonas reales de la ciudad, municipios
 * del entorno, idioma cooficial, lo que exige la web de ese sector y cómo
 * buscan sus clientes allí.
 *
 * Regla: solo datos verificables. Nada de casos de clientes, cifras de
 * mercado ni testimonios inventados.
 *
 * Se inserta entre <!--dmw:local--> y <!--/dmw:local-->, justo antes de las
 * preguntas frecuentes. Lo genera tools/build.mjs; no editar en el HTML.
 */

import { todasLasWebs } from './proyectos-data.mjs';
import { UBICACIONES } from './ubicaciones.mjs';

// ---------------------------------------------------------------------------
// Ciudades
// ---------------------------------------------------------------------------

/** idioma: lengua cooficial en la que también se busca en esa ciudad. */
export const CIUDAD_LOCAL = {
  'a-coruna':   { nombre: 'A Coruña',   zonas: ['Ciudad Vieja', 'Monte Alto', 'Os Mallos', 'Matogrande', 'Los Rosales', 'Elviña'], entorno: ['Arteixo', 'Oleiros', 'Culleredo', 'Cambre'], idioma: 'gallego' },
  'alicante':   { nombre: 'Alicante',   zonas: ['Centro', 'Benalúa', 'San Blas', 'Carolinas', 'Albufereta', 'Playa de San Juan'], entorno: ['San Vicente del Raspeig', 'Sant Joan d\'Alacant', 'El Campello', 'Mutxamel'], idioma: 'valenciano' },
  'barcelona':  { nombre: 'Barcelona',  zonas: ['Eixample', 'Gràcia', 'Sants-Montjuïc', 'Sant Martí', 'Horta-Guinardó', 'Sarrià-Sant Gervasi'], entorno: ['L\'Hospitalet de Llobregat', 'Badalona', 'Sant Cugat del Vallès', 'Cornellà de Llobregat'], idioma: 'catalán' },
  'bilbao':     { nombre: 'Bilbao',     zonas: ['Abando', 'Indautxu', 'Deusto', 'Casco Viejo', 'Santutxu', 'Rekalde'], entorno: ['Barakaldo', 'Getxo', 'Basauri', 'Leioa'], idioma: 'euskera' },
  'burgos':     { nombre: 'Burgos',     zonas: ['Centro', 'Gamonal', 'Capiscol', 'Fuentecillas', 'San Pedro y San Felices', 'Villímar'], entorno: ['Villagonzalo Pedernales', 'Cardeñadijo', 'Villalbilla de Burgos', 'Quintanadueñas'] },
  'cordoba':    { nombre: 'Córdoba',    zonas: ['Centro', 'Ciudad Jardín', 'Fuensanta', 'Levante', 'Santa Rosa', 'El Brillante'], entorno: ['Montilla', 'Lucena', 'Puente Genil', 'Palma del Río'] },
  'gijon':      { nombre: 'Gijón',      zonas: ['Centro', 'Cimadevilla', 'La Arena', 'El Llano', 'La Calzada', 'Somió'], entorno: ['Oviedo', 'Avilés', 'Villaviciosa', 'Carreño'] },
  'granada':    { nombre: 'Granada',    zonas: ['Centro', 'Albaicín', 'Realejo', 'Zaidín', 'La Chana', 'Ronda'], entorno: ['Armilla', 'Maracena', 'La Zubia', 'Ogíjares'] },
  'las-palmas': { nombre: 'Las Palmas de Gran Canaria', corto: 'Las Palmas', zonas: ['Vegueta', 'Triana', 'Guanarteme', 'Alcaravaneras', 'Schamann', 'Tamaraceite'], entorno: ['Telde', 'Arucas', 'Santa Brígida', 'San Bartolomé de Tirajana'] },
  'logrono':    { nombre: 'Logroño',    zonas: ['Centro', 'Casco Antiguo', 'Cascajos', 'Yagüe', 'El Cubo', 'Los Lirios'], entorno: ['Lardero', 'Villamediana de Iregua', 'Navarrete', 'Fuenmayor'] },
  'madrid':     { nombre: 'Madrid',     zonas: ['Chamberí', 'Salamanca', 'Retiro', 'Tetuán', 'Carabanchel', 'Vallecas'], entorno: ['Alcobendas', 'Pozuelo de Alarcón', 'Getafe', 'Alcalá de Henares'] },
  'malaga':     { nombre: 'Málaga',     zonas: ['Centro', 'Teatinos', 'El Palo', 'Pedregalejo', 'Cruz de Humilladero', 'Carretera de Cádiz'], entorno: ['Torremolinos', 'Benalmádena', 'Rincón de la Victoria', 'Alhaurín de la Torre'], extranjeros: true },
  'murcia':     { nombre: 'Murcia',     zonas: ['Centro', 'El Carmen', 'Santa María de Gracia', 'La Flota', 'Espinardo', 'El Palmar'], entorno: ['Molina de Segura', 'Alcantarilla', 'Las Torres de Cotillas', 'Santomera'] },
  'palma':      { nombre: 'Palma',      zonas: ['Casco Antiguo', 'Santa Catalina', 'Son Espanyolet', 'Pere Garau', 'El Molinar', 'Son Armadams'], entorno: ['Marratxí', 'Calvià', 'Llucmajor', 'Inca'], idioma: 'catalán', extranjeros: true },
  'pamplona':   { nombre: 'Pamplona',   zonas: ['Casco Antiguo', 'Ensanche', 'Iturrama', 'San Juan', 'Mendebaldea', 'Rochapea'], entorno: ['Burlada', 'Villava', 'Barañáin', 'Zizur Mayor'], idioma: 'euskera' },
  'salamanca':  { nombre: 'Salamanca',  zonas: ['Centro', 'Garrido', 'Prosperidad', 'Pizarrales', 'Tejares', 'El Zurguén'], entorno: ['Santa Marta de Tormes', 'Villamayor', 'Carbajosa de la Sagrada', 'Cabrerizos'] },
  'santander':  { nombre: 'Santander',  zonas: ['Centro', 'El Sardinero', 'Cazoña', 'Castilla-Hermida', 'General Dávila', 'Valdenoja'], entorno: ['Torrelavega', 'Camargo', 'Piélagos', 'Santa Cruz de Bezana'] },
  'sevilla':    { nombre: 'Sevilla',    zonas: ['Triana', 'Nervión', 'Los Remedios', 'Macarena', 'Sevilla Este', 'Bellavista'], entorno: ['Dos Hermanas', 'Alcalá de Guadaíra', 'Mairena del Aljarafe', 'Tomares'] },
  'valencia':   { nombre: 'Valencia',   zonas: ['Ruzafa', 'El Carmen', 'Benimaclet', 'Campanar', 'Patraix', 'El Cabanyal'], entorno: ['Torrent', 'Paterna', 'Burjassot', 'Mislata'], idioma: 'valenciano' },
  'valladolid': { nombre: 'Valladolid', zonas: ['Centro', 'Delicias', 'Parquesol', 'La Rondilla', 'Huerta del Rey', 'Covaresa'], entorno: ['Laguna de Duero', 'Arroyo de la Encomienda', 'Simancas', 'Tudela de Duero'] },
  'vigo':       { nombre: 'Vigo',       zonas: ['Centro', 'Bouzas', 'Teis', 'Coia', 'Traviesas', 'Navia'], entorno: ['Redondela', 'Cangas', 'Moaña', 'Nigrán'], idioma: 'gallego' },
  'vitoria':    { nombre: 'Vitoria-Gasteiz', corto: 'Vitoria', zonas: ['Casco Viejo', 'Ensanche', 'Lakua', 'Zabalgana', 'Salburua', 'Judimendi'], entorno: ['Llodio', 'Amurrio', 'Salvatierra', 'Iruña de Oca'], idioma: 'euskera' },
  'zaragoza':   { nombre: 'Zaragoza',   zonas: ['Centro', 'Delicias', 'Actur', 'Las Fuentes', 'San José', 'Valdespartera'], entorno: ['Utebo', 'Cuarte de Huerva', 'Villanueva de Gállego', 'La Puebla de Alfindén'] }
};

// ---------------------------------------------------------------------------
// Sectores con páginas de ciudad
// ---------------------------------------------------------------------------

/**
 * claves: lo que la web de ese sector necesita sí o sí.
 * buscan: cómo lo busca su cliente; {z} es una zona de la ciudad.
 * faq: preguntas propias del sector; {c} es la ciudad.
 */
export const SECTOR_LOCAL = {
  'web-fontaneros': {
    quien: 'un fontanero',
    claves: [
      ['Teléfono y WhatsApp a un toque', 'Quien tiene una fuga no rellena formularios: llama. El botón de llamada tiene que verse sin hacer scroll en el móvil.'],
      ['Urgencias y horario claros', 'Si atiendes urgencias o fines de semana, dilo arriba y en el título de la página. Es lo primero que filtra el cliente.'],
      ['Servicios uno a uno', 'Desatascos, fugas, calentadores, termos, bajantes, baños: cada servicio nombrado es una búsqueda más en la que puedes aparecer.'],
      ['Zona de trabajo', 'Lista los barrios y municipios a los que te desplazas. Google necesita leerlos para enseñarte a quien busca cerca.']
    ],
    buscan: ['fontanero urgente en {z}', 'desatascos {z}', 'reparar fuga de agua {z}', 'cambiar calentador {z}'],
    faq: [
      ['¿Puedo poner que atiendo urgencias 24 horas en {c}?', 'Sí, y conviene hacerlo solo si es verdad: se muestra en la cabecera, en el título de la página y en tu ficha de Google, y el botón de llamada queda fijo en el móvil.'],
      ['¿Puedo poner precios orientativos de mis servicios?', 'Sí. Una tabla con precios desde (desplazamiento, desatasco, cambio de grifo) filtra llamadas que no te interesan y genera confianza. Si prefieres no publicarlos, ponemos un botón de presupuesto por WhatsApp.']
    ]
  },
  'web-electricistas': {
    quien: 'un electricista',
    claves: [
      ['Empresa instaladora habilitada', 'Indica que eres instalador autorizado y que emites el certificado de instalación (boletín). Es lo que diferencia a un profesional de un chapuzas.'],
      ['Averías y urgencias', 'Apagones, saltos del diferencial o cuadros quemados: si atiendes urgencias, que se vea arriba con el teléfono.'],
      ['Servicios con nombre propio', 'Boletines, cambio de cuadro eléctrico, aumento de potencia, cargadores para coche eléctrico, iluminación LED: cada uno, su apartado.'],
      ['Trabajos para comunidades y locales', 'Si trabajas para comunidades de vecinos, comercios u oficinas, dilo. Son clientes que buscan de otra manera y repiten.']
    ],
    buscan: ['electricista urgente en {z}', 'boletín eléctrico {z}', 'instalar cargador coche eléctrico {z}', 'cambiar cuadro eléctrico {z}'],
    faq: [
      ['¿Es útil tener una página para los boletines eléctricos en {c}?', 'Sí. Quien vende o alquila un piso o da de alta la luz busca exactamente eso, y es una búsqueda con intención de contratar. Le damos su propio apartado con lo que incluye y cómo pedirlo.'],
      ['¿Puedo destacar la instalación de cargadores para coche eléctrico?', 'Sí. Es un servicio que se busca cada vez más y conviene que tenga su sección, con fotos de trabajos reales si las tienes.']
    ]
  },
  'web-peluquerias': {
    quien: 'una peluquería',
    claves: [
      ['Reserva de cita sin llamar', 'Un botón de WhatsApp con el mensaje preparado o un enlace a tu sistema de reservas. Mucha gente pide cita fuera de horario.'],
      ['Carta de servicios con precios', 'Corte, color, mechas, tratamientos: con precio o con precio desde. Quien compara peluquerías lo mira antes que nada.'],
      ['Fotos de trabajos reales', 'Una galería de cortes y colores hechos en tu salón vende más que cualquier texto.'],
      ['Horario y cómo llegar', 'Horario, mapa y referencias para llegar (parada de metro o autobús, aparcamiento cercano).']
    ],
    buscan: ['peluquería en {z}', 'peluquería cerca de mí en {z}', 'mechas balayage {z}', 'corte de pelo hombre {z}'],
    faq: [
      ['¿Se puede conectar la web con mi sistema de reservas?', 'Sí. Si ya usas una aplicación de citas, enlazamos su página de reservas desde los botones de la web; si no, dejamos la reserva por WhatsApp con el mensaje preparado.'],
      ['¿Puedo enseñar mi Instagram en la web de mi peluquería en {c}?', 'Sí, enlazamos tu perfil. Pero las fotos importantes van también en la propia web: Google no lee Instagram y la web es la que te posiciona.']
    ]
  },
  'web-mudanzas': {
    quien: 'una empresa de mudanzas',
    claves: [
      ['Presupuesto rápido', 'Un formulario corto (origen, destino, metros o habitaciones, fecha) o WhatsApp. El cliente de mudanzas pide varios presupuestos el mismo día.'],
      ['Tipos de servicio', 'Mudanzas locales, nacionales, de oficinas, guardamuebles, montaje de muebles, embalaje: cada uno nombrado.'],
      ['Confianza', 'Seguro de la mercancía, flota propia y fotos de tus vehículos y de tu equipo trabajando.'],
      ['Rutas frecuentes', 'Si haces a menudo trayectos concretos, nómbralos: quien busca una mudanza de una ciudad a otra lo escribe así en Google.']
    ],
    buscan: ['mudanzas en {z}', 'empresa de mudanzas económica {z}', 'guardamuebles {z}', 'mudanza pequeña {z}'],
    faq: [
      ['¿Puedo recibir los datos de la mudanza directamente en WhatsApp?', 'Sí. El botón de presupuesto abre WhatsApp con un mensaje que ya pide origen, destino, fecha y tamaño de la mudanza, para que contestes con precio sin ir y venir.'],
      ['¿Conviene hablar del guardamuebles en la web de mudanzas en {c}?', 'Sí, si lo ofreces. Es una búsqueda propia, con clientes que a menudo acaban contratando también la mudanza.']
    ]
  },
  'web-reformas': {
    quien: 'una empresa de reformas',
    claves: [
      ['Antes y después', 'Fotos de obras terminadas, mejor si van en parejas antes y después. Es lo que más convence en reformas.'],
      ['Tipos de reforma', 'Integrales, de cocina, de baño, de locales, pintura, pladur: cada tipo con su apartado y sus fotos.'],
      ['Cómo trabajas', 'Visita, presupuesto cerrado, plazos, quién se encarga de los permisos y la retirada de escombros. Quita miedos.'],
      ['Garantía', 'Si das garantía sobre la obra, ponlo por escrito en la web.']
    ],
    buscan: ['reforma de baño en {z}', 'reforma integral de piso {z}', 'reforma de cocina {z}', 'empresa de reformas {z}'],
    faq: [
      ['¿Cuántas fotos de obras necesito para la web?', 'Con 6 u 8 trabajos bien fotografiados basta para empezar. Si no tienes buenas fotos, te decimos cómo hacerlas con el móvil y las optimizamos para que carguen rápido.'],
      ['¿Puedo explicar los permisos de obra en {c}?', 'Sí, y es buena idea contar en general que te encargas de la licencia o comunicación previa ante el ayuntamiento. Los detalles concretos los das en el presupuesto.']
    ]
  },
  'web-abogados': {
    quien: 'un despacho de abogados',
    claves: [
      ['Áreas de práctica separadas', 'Familia, laboral, penal, extranjería, herencias: cada área con su página o su apartado. Nadie busca "abogado" a secas.'],
      ['Colegiación visible', 'Nombre de los letrados y número de colegiado. Da seguridad y es lo que esperan ver.'],
      ['Primera consulta', 'Explica cómo es la primera consulta, si tiene coste y cómo se pide cita.'],
      ['Publicidad responsable', 'La deontología de la abogacía impide prometer resultados: la web habla de experiencia y método, nunca de casos ganados garantizados.']
    ],
    buscan: ['abogado de familia en {z}', 'abogado laboralista {z}', 'abogado de herencias {z}', 'abogado de extranjería {z}'],
    faq: [
      ['¿Puedo publicar casos o sentencias en la web del despacho en {c}?', 'Con cuidado: siempre anonimizados y sin prometer resultados. Lo que mejor funciona son artículos que explican dudas frecuentes de cada área.'],
      ['¿Es mejor una página por cada área de práctica?', 'Sí. Cada área es una búsqueda distinta. Una página para familia, otra para laboral, etc., posiciona mucho mejor que una sola página con todo.']
    ]
  },
  'web-dentistas': {
    quien: 'una clínica dental',
    claves: [
      ['Datos sanitarios obligatorios', 'El número de registro sanitario del centro y el número de colegiado de los profesionales, que la normativa de publicidad sanitaria pide mostrar.'],
      ['Tratamientos uno a uno', 'Implantes, ortodoncia invisible, limpieza, blanqueamiento, odontopediatría: cada tratamiento es una búsqueda.'],
      ['Equipo y clínica', 'Fotos reales del equipo y de las instalaciones. En salud, ver caras da confianza.'],
      ['Cita y financiación', 'Botón de cita a la vista y, si la ofreces, información de financiación de tratamientos.']
    ],
    buscan: ['dentista en {z}', 'implantes dentales {z}', 'ortodoncia invisible {z}', 'dentista urgente {z}'],
    faq: [
      ['¿Qué datos legales debe llevar la web de una clínica dental en {c}?', 'Como mínimo, el número de registro sanitario del centro y los datos de colegiación de los profesionales, además del aviso legal y la política de privacidad. Te pedimos esos datos y los colocamos donde corresponde.'],
      ['¿Puedo publicar fotos de antes y después de tratamientos?', 'Solo con el consentimiento expreso del paciente y sin que se le pueda identificar si no lo autoriza. Si no las tienes, funcionan bien las fotos del equipo y la clínica.']
    ]
  },
  'web-psicologos': {
    quien: 'una consulta de psicología',
    claves: [
      ['Habilitación y colegiación', 'Número de colegiado y, si haces psicología sanitaria, que eres Psicólogo General Sanitario o el centro está autorizado.'],
      ['Qué tratas', 'Ansiedad, depresión, pareja, duelo, infantojuvenil: nombrar los motivos de consulta ayuda a que te encuentren y a que el paciente se reconozca.'],
      ['Online y presencial', 'Si atiendes por videollamada, dilo: amplía tu zona a toda España.'],
      ['Primer contacto fácil', 'Muchos pacientes dudan antes de escribir. Un mensaje de WhatsApp ya preparado o un formulario corto rebaja esa barrera.']
    ],
    buscan: ['psicólogo en {z}', 'psicólogo ansiedad {z}', 'terapia de pareja {z}', 'psicólogo infantil {z}'],
    faq: [
      ['¿Puedo ofrecer terapia online desde la web aunque esté en {c}?', 'Sí. Lo dejamos claro en la web y en tu ficha de Google, y orientamos parte de los textos a búsquedas de terapia online, que no dependen de la ciudad.'],
      ['¿Cómo se cuida la privacidad en el formulario de contacto?', 'Pedimos solo lo imprescindible (nombre y forma de contacto), sin preguntar por el motivo de consulta, con conexión cifrada y la política de privacidad enlazada.']
    ]
  },
  'web-academias': {
    quien: 'una academia',
    claves: [
      ['Cursos con ficha propia', 'Cada curso, nivel u oposición con su horario, duración, modalidad y precio o forma de pedirlo.'],
      ['Calendario de matrícula', 'Fechas de inicio y plazos de inscripción. Es lo que más se consulta en septiembre y enero.'],
      ['Resultados y profesorado', 'Presenta al profesorado. Si das porcentajes de aprobados, que sean reales y se puedan justificar.'],
      ['Clase de prueba', 'Si ofreces clase de prueba o nivelación gratuita, que sea el botón principal.']
    ],
    buscan: ['academia de inglés en {z}', 'clases particulares {z}', 'academia de oposiciones {z}', 'refuerzo escolar {z}'],
    faq: [
      ['¿Puedo publicar los horarios y que los cambie yo?', 'Te dejamos los horarios en una tabla fácil de actualizar, y dentro de los 12 meses de soporte los cambios pequeños los hacemos nosotros.'],
      ['¿Conviene tener una página para cada curso en {c}?', 'Sí. "Academia de inglés" y "preparación de la selectividad" son búsquedas distintas, con públicos distintos. Cada curso con su página posiciona mejor.']
    ]
  },
  'web-fotografos': {
    quien: 'un fotógrafo',
    claves: [
      ['Portfolio que carga rápido', 'Imágenes en formato moderno y tamaño ajustado: un portfolio pesado tarda en abrir en el móvil y el cliente se va.'],
      ['Especialidades', 'Bodas, comuniones, newborn, producto, empresa: cada especialidad con su galería.'],
      ['Paquetes y disponibilidad', 'Precios orientativos o paquetes y cómo consultar fechas libres.'],
      ['Textos alternativos', 'Cada foto con una descripción: así Google Imágenes también te trae visitas.']
    ],
    buscan: ['fotógrafo de bodas en {z}', 'fotógrafo de comuniones {z}', 'sesión de fotos {z}', 'fotógrafo de producto {z}'],
    faq: [
      ['¿Cuántas fotos puedo poner en mi web de fotógrafo?', 'Las que quieras, pero recomendamos seleccionar: 15 a 30 por especialidad. Las optimizamos para que la galería cargue rápido en el móvil.'],
      ['¿Puedo enseñar fotos de clientes de {c}?', 'Sí, con su consentimiento. Muchos fotógrafos lo incluyen en el contrato de la sesión.']
    ]
  },
  'web-coaches': {
    quien: 'un coach',
    claves: [
      ['A quién ayudas', 'Un nicho concreto (emprendedores, mandos intermedios, cambio de carrera) convierte mucho más que "coaching para todos".'],
      ['Formación y acreditaciones', 'Tu formación y, si la tienes, la acreditación de una asociación profesional de coaching.'],
      ['Sesión de descubrimiento', 'Una primera llamada para conocerse, como botón principal.'],
      ['Contenido propio', 'Unos pocos artículos o recursos que demuestren cómo piensas y trabajas.']
    ],
    buscan: ['coach personal en {z}', 'coaching ejecutivo {z}', 'coach de carrera {z}', 'coaching online'],
    faq: [
      ['¿Trabajar online me resta clientes en {c}?', 'Al contrario: la web puede posicionarte en tu ciudad y, a la vez, captar clientes de toda España para sesiones online.'],
      ['¿Qué pongo si aún tengo pocos testimonios?', 'Explica tu método y tu formación con detalle. Los testimonios se añaden a medida que llegan, y dentro del soporte te los subimos nosotros.']
    ]
  },
  'web-nutricionistas': {
    quien: 'un nutricionista',
    claves: [
      ['Titulación y colegiación', 'Que eres Dietista-Nutricionista titulado y tu número de colegiado. Es lo que te diferencia de quien no tiene formación sanitaria.'],
      ['Especialidades', 'Pérdida de peso, nutrición deportiva, digestiva, embarazo, infantil: cada una nombrada.'],
      ['Consulta online', 'Si haces seguimiento online, dilo: amplía tu alcance a toda España.'],
      ['Precios de consulta', 'Primera consulta y revisiones, o bonos. Quita la duda más habitual antes de escribir.']
    ],
    buscan: ['nutricionista en {z}', 'dietista para perder peso {z}', 'nutricionista deportivo {z}', 'nutricionista online'],
    faq: [
      ['¿Puedo vender bonos de consultas desde la web?', 'Sí. Podemos mostrar los bonos y enlazar a un pago online o dejar la reserva por WhatsApp, según cómo prefieras cobrar.'],
      ['¿Me conviene orientarme a {c} o a toda España?', 'A las dos cosas: la ficha de Google y los textos locales te traen pacientes de tu zona, y la consulta online te abre al resto.']
    ]
  },
  'web-talleres-mecanicos': {
    quien: 'un taller mecánico',
    claves: [
      ['Servicios y marcas', 'Cambio de aceite, frenos, neumáticos, pre-ITV, diagnosis, aire acondicionado; y las marcas en las que estás especializado.'],
      ['Registro del taller', 'Tu número de registro de taller y si trabajas con compañías de seguros o con renting.'],
      ['Cita previa', 'Pedir cita por WhatsApp indicando matrícula y avería ahorra llamadas a los dos.'],
      ['Ubicación y horario', 'Mapa, horario y si ofreces vehículo de sustitución o recogida a domicilio.']
    ],
    buscan: ['taller mecánico en {z}', 'cambio de aceite {z}', 'pre-ITV {z}', 'taller de frenos {z}'],
    faq: [
      ['¿Puedo poner precios cerrados de revisiones en {c}?', 'Sí. Precios de servicios estándar (cambio de aceite y filtros, pastillas de freno) generan confianza y llamadas. Lo demás, por presupuesto.'],
      ['¿Ayuda la web a conseguir reseñas en Google?', 'Sí. Añadimos un enlace directo para dejar reseña que puedes mandar por WhatsApp al entregar el coche, el momento en que más gente la deja.']
    ]
  }
};

// ---------------------------------------------------------------------------
// HTML del bloque
// ---------------------------------------------------------------------------

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lista = arr => arr.length > 1 ? arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1] : arr[0];

const CSS = `<style>
.dmw-loc{padding:72px 0;background:#0C1536;border-top:1px solid var(--border,#24325F);color:#F2F5FC}
.dmw-loc h2{font-family:var(--display,'Archivo','Archivo Reserva',Arial,sans-serif);font-size:clamp(30px,4.2vw,50px);font-weight:400;letter-spacing:.01em;line-height:1.02;margin:0 0 18px}
.dmw-loc h2 span{color:#A9B6DA}
.dmw-loc h3{font-size:17px;font-weight:600;margin:0 0 6px;color:#F2F5FC}
.dmw-loc p,.dmw-loc li{font-size:16px;font-weight:400;line-height:1.75;color:rgba(255,255,255,.72)}
.dmw-loc .lead{max-width:760px;margin:0 0 32px}
.dmw-loc .lg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin:0 0 40px}
.dmw-loc .lc{border:1px solid var(--border,#24325F);border-radius:14px;padding:22px}
.dmw-loc .lc p{font-size:15px;margin:0}
.dmw-loc .qs{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 36px;padding:0;list-style:none}
.dmw-loc .qs li{font-size:14px;line-height:1.3;padding:9px 15px;border:1px solid var(--border,#24325F);border-radius:100px;color:rgba(255,255,255,.8)}
.dmw-loc .qs li::before{content:'⌕ ';color:#7FA3F5}
.dmw-loc details{border-top:1px solid var(--border,#24325F);padding:16px 0}
.dmw-loc details:last-child{border-bottom:1px solid var(--border,#24325F)}
.dmw-loc summary{cursor:pointer;font-size:17px;font-weight:500;color:#F2F5FC;list-style:none}
.dmw-loc summary::-webkit-details-marker{display:none}
.dmw-loc summary::after{content:'+';float:right;color:#7FA3F5}
.dmw-loc details[open] summary::after{content:'−'}
.dmw-loc details p{margin:10px 0 0}
.dmw-loc .links{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 0}
.dmw-loc .links a{font-size:14px;color:#F2F5FC;text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(127,163,245,.6)}
.dmw-loc .links a:hover{color:#7FA3F5}
.dmw-loc .tr{list-style:none;margin:8px 0 40px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.dmw-loc .tr a{display:block;height:100%;padding:16px 18px;border-radius:6px;border-top:6px solid #FFD02F;background:#fff;color:#0A1230;text-decoration:none}
.dmw-loc .tr b{display:block;font-size:16px;margin-bottom:4px}.dmw-loc .tr span{display:block;font-size:14px;color:#46506B}
.dmw-loc .tr a:hover b{text-decoration:underline}
@media(max-width:640px){.dmw-loc{padding:56px 0}}
</style>`;

function parrafoEntorno(c, quien) {
  const nombre = c.corto || c.nombre;
  let t = `Una búsqueda local en ${nombre} rara vez dice solo "${nombre}": la gente escribe su barrio (${lista(c.zonas.slice(0, 4))}) o el municipio donde vive, como ${lista(c.entorno)}. `;
  t += quien
    ? `Por eso la web de ${quien} en ${nombre} nombra las zonas a las que de verdad te desplazas y las enlaza con tu ficha de Google Business, que es la que aparece en el mapa.`
    : `Por eso cada web que hacemos en ${nombre} nombra las zonas reales donde trabaja el negocio y se conecta con su ficha de Google Business, que es la que aparece en el mapa.`;
  return t;
}

function parrafoIdioma(c) {
  const nombre = c.corto || c.nombre;
  const partes = [];
  if (c.idioma) partes.push(`En ${nombre} también se busca en ${c.idioma}. Si tus clientes lo usan, podemos añadir la versión en ${c.idioma} de los textos principales o, al menos, incluir los nombres de los servicios en las dos lenguas.`);
  if (c.extranjeros) partes.push(`Hay además mucho residente extranjero que busca en inglés: una página en inglés con tus servicios básicos puede traerte clientes que la competencia no atiende.`);
  return partes.join(' ');
}

/** Webs de clientes que trabajan en esa ciudad; con `landing`, solo las de ese sector. */
function trabajos(ciudadSlug, titulo, landing) {
  const webs = todasLasWebs()
    .map(w => ({ ...w, u: UBICACIONES[w.url.replace(/^https?:\/\/(www\.)?/, '')] }))
    .filter(w => w.u?.paginas.includes(ciudadSlug) && (!landing || w.landing === landing));
  if (!webs.length) return '';
  return `<h3>${esc(titulo)}</h3>
    <ul class="tr">${webs.map(w => `<li><a href="${w.url}" target="_blank" rel="noopener"><b>${esc(w.nombre)}</b><span>${esc(w.sub)}</span><span>${esc(w.u.lugar)}</span></a></li>`).join('')}</ul>`;
}

/** Bloque para una página de ciudad (diseno-web-X). */
export function bloqueCiudad(ciudadSlug, sectoresConPagina) {
  const c = CIUDAD_LOCAL[ciudadSlug];
  if (!c) return null;
  const nombre = c.corto || c.nombre;
  const idioma = parrafoIdioma(c);
  const enlaces = sectoresConPagina.map(s => `<a href="/${s.slug}-${ciudadSlug}">${esc(s.label)} en ${esc(nombre)}</a>`).join('');
  return `${CSS}
<section class="dmw-loc" aria-labelledby="loc-t">
  <div class="w">
    <div class="eyebrow">SEO local en ${esc(nombre)}</div>
    <h2 id="loc-t">Cómo te buscan<br><span>en ${esc(nombre)}</span></h2>
    <p class="lead">${esc(parrafoEntorno(c))}</p>
    <div class="lg">
      <div class="lc"><h3>Barrios de ${esc(nombre)}</h3><p>${esc(lista(c.zonas))}. Cada zona que nombras en la web es una búsqueda más en la que puedes aparecer.</p></div>
      <div class="lc"><h3>Área de ${esc(nombre)}</h3><p>${esc(lista(c.entorno))}. Si das servicio fuera de la ciudad, la web lo dice para no perder esos clientes.</p></div>
      ${idioma ? `<div class="lc"><h3>Idiomas</h3><p>${esc(idioma)}</p></div>` : `<div class="lc"><h3>Tu ficha de Google</h3><p>La web y la ficha de Google Business deben repetir el mismo nombre, dirección y teléfono. Si no coinciden, Google confía menos en las dos.</p></div>`}
    </div>
    ${trabajos(ciudadSlug, `Clientes nuestros que trabajan en ${nombre} y su zona`)}
    ${enlaces ? `<h3>Webs por sector en ${esc(nombre)}</h3><div class="links">${enlaces}</div>` : ''}
  </div>
</section>`;
}

/** Bloque para una página de sector×ciudad (web-SECTOR-CIUDAD). */
export function bloqueSectorCiudad(sectorSlug, sectorLabel, ciudadSlug) {
  const c = CIUDAD_LOCAL[ciudadSlug];
  const s = SECTOR_LOCAL[sectorSlug];
  if (!c || !s) return null;
  const nombre = c.corto || c.nombre;
  const zonas = c.zonas;
  // Cada búsqueda con una zona distinta de la ciudad, en orden estable.
  const busquedas = s.buscan.map((b, i) => b.replace('{z}', zonas[i % zonas.length]));
  const idioma = parrafoIdioma(c);
  const faqs = s.faq.map(([q, a]) => `<details><summary>${esc(q.replace('{c}', nombre))}</summary><p>${esc(a.replace('{c}', nombre))}</p></details>`).join('\n      ');
  return `${CSS}
<section class="dmw-loc" aria-labelledby="loc-t">
  <div class="w">
    <div class="eyebrow">${esc(sectorLabel)} en ${esc(nombre)}</div>
    <h2 id="loc-t">Qué necesita la web de<br><span>${esc(s.quien)} en ${esc(nombre)}</span></h2>
    <div class="lg">
      ${s.claves.map(([t, p]) => `<div class="lc"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('\n      ')}
    </div>
    ${trabajos(ciudadSlug, `Clientes nuestros de este sector que trabajan en ${nombre} y su zona`, sectorSlug)}
    <h3>Así te buscan en ${esc(nombre)}</h3>
    <p class="lead">${esc(parrafoEntorno(c, s.quien))}${idioma ? ' ' + esc(idioma) : ''}</p>
    <ul class="qs" aria-label="Búsquedas habituales">
      ${busquedas.map(b => `<li>${esc(b)}</li>`).join('')}
    </ul>
    <h3>Dudas habituales de ${esc(sectorLabel.toLowerCase())} en ${esc(nombre)}</h3>
    <div>
      ${faqs}
    </div>
    <div class="links"><a href="/${sectorSlug}">Web para ${esc(sectorLabel.toLowerCase())} en toda España</a><a href="/diseno-web-${ciudadSlug}">Diseño web en ${esc(nombre)}</a></div>
  </div>
</section>`;
}
