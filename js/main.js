/* =====================================================================
   PORTAFOLIO PERSONAL

   PARTE A. CONTENIDO EDITABLE  -> lo único que necesitas tocar
     A1. SITIO         nombre, enlaces, hoja de vida, foto
     A2. PROYECTOS     tarjetas del portafolio
     A2b. SERVICIOS    servicios que ofreces, con su ejemplo
     A3. TRAYECTORIA   línea de tiempo

   PARTE B. FUNCIONAMIENTO
     B1. Utilidades          B5. Gráficos de proyectos
     B2. Datos del sitio     B6. Proyectos y detalle
     B3. Navegación          B7. Trayectoria
     B4. Simulador           B8. Habilidades, animaciones e inicio

   Los textos de Hero, Sobre mí, Habilidades y Contacto están en index.html.
   ===================================================================== */
'use strict';

// Estadísticas de visitas (Vercel Web Analytics, sin cookies). Solo en la dirección oficial;
// requiere Analytics activado en el panel del proyecto en Vercel.
if (location.hostname === 'datamartinez.vercel.app') {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const va = document.createElement('script');
  va.defer = true;
  va.src = '/_vercel/insights/script.js';
  document.head.appendChild(va);
}

/* =====================================================================
   PARTE A. CONTENIDO EDITABLE
   ===================================================================== */

/* A1. SITIO ----------------------------------------------------------- */
const SITIO = {
  nombre: 'DaTa Martínez',       // Si lo cambias, actualiza también <title> y las etiquetas meta de index.html

  nombreCompleto: 'David Taborda Martínez', // Sobre mí y pie de página

  // Deja '' en lo que todavía no tengas: aparecerá como "por completar".
  // Correo y WhatsApp van partidos para que los robots que buscan direcciones en el código no los reconozcan.
  // Correo: ['usuario', 'dominio'], se une con @. Si no tienes, deja ''.
  correo: ['davidtaborda2000', 'gmail.com'].join('@'),
  linkedin: 'https://www.linkedin.com/in/david-taborda-martinez-916a241b3/', // Ej.: 'https://www.linkedin.com/in/tu-usuario'
  github: 'https://github.com/Datamartinez', // Ej.: 'https://github.com/tu-usuario'

  // WhatsApp: número con indicativo del país, en grupos de dígitos (Colombia = 57).
  // Ej.: ['57', '300', '123', '4567']. Si queda '', el botón flotante no aparece.
  whatsapp: ['57', '350', '569', '8358'].join(''),
  whatsappMensaje: 'Hola David, vi tu portafolio y me gustaría hablar contigo sobre tus servicios.',
  institucion: 'Fundación Universitaria CEIPA, 2025', // Ej.: 'Universidad X, 2024'
  foto: 'assets/images/retrato-grado.webp?v=2', // Vertical, 4:5. Deja '' para no mostrar foto

  hojaDeVida: {
    archivo: 'assets/documents/hoja-de-vida.pdf',
    provisional: false           // Cambia a false cuando reemplaces el PDF por el definitivo
  },

  // true  = muestra lo pendiente con su etiqueta (para trabajar en el sitio)
  // false = oculta todo lo pendiente (para publicar)
  mostrarPendientes: false
};

/* A2. PROYECTOS ---------------------------------------------------------
   Para agregar uno, copia un bloque { ... } y cambia sus datos.

   estado:     'profesional' (trabajo real para un cliente) | 'demostrativo' (datos
               simulados) | 'pendiente' | 'publicado'
   grafico:    'margenes' | 'financiacion' | 'regresion' | 'sensibilidad' | 'presupuesto' | ''
   imagen:     ruta de una captura; si existe, reemplaza al gráfico
   resultados: lista de hallazgos o aprendizajes reales. Si está vacía se
               muestra 'resultadoEsperado' identificado como tal.
   enlaces:    [{ texto: 'Ver repositorio', url: 'https://...' }]

   Los proyectos 'profesional' se muestran destacados, antes de los demostrativos,
   con una ficha (cliente, rol, periodo) en lugar de gráfico. En ellos
   'metodologia' se titula "Funciones", 'resultados' se titula "Hallazgos
   principales" y no se muestra un resultado esperado. Opcionales:
   indicadores: { titulo, filas: [['Etiqueta', porcentaje]], nota, sinAlerta } barras en la ficha.
               nota = qué significa 100 % (por defecto "lo presupuestado");
               sinAlerta = true para no marcar en rojo las barras bajo 75 %
   informe:     { titulo, pasos: [...] } método de un entregable concreto
   sitio:       URL del sitio web oficial del cliente. Ponla SIEMPRE en los proyectos
               'profesional': el nombre del cliente en la ficha se vuelve un enlace a ella
   logo:        ruta del logo del cliente; se muestra sobre fondo blanco y
               siempre a la misma altura (--logo-alto en styles.css)
   metas:       { titulo, resumen, items: [['Plazo', 'Meta']] } metas propias del
               rol; el resumen va en la tarjeta y la lista en el detalle
   --------------------------------------------------------------------- */
const PROYECTOS = [
  {
    nombre: 'Prospectiva y presupuesto 2027',
    estado: 'profesional',
    cliente: 'Ministerio Verdad y Vida',
    sitio: 'https://mvv.org.co/',
    rol: 'Consultor financiero',
    periodo: '2026',
    enCurso: true,
    // Solo porcentajes: el ministerio no publica sus cifras
    indicadores: {
      titulo: 'Ingresos y gastos, enero a octubre de 2026 frente a 2025',
      filas: [['Ingresos', 101.6], ['Gastos', 99.1]],
      nota: '100 % = lo del mismo periodo de 2025'
    },
    descripcion: 'Presupuesto, flujo de caja e informes para la dirección. Entregable más reciente: el análisis financiero y de ejecución presupuestal de enero a octubre de 2026.',
    objetivo: 'Explicar a la dirección cómo cambiaron ingresos y gastos frente a 2025, qué está detrás de esa diferencia y qué decisiones conviene priorizar antes del presupuesto 2027.',
    // El caso contado: se muestra al abrir el detalle, antes de las funciones. Sin cifras en pesos.
    caso: [
      ['El reto', 'De enero a octubre de 2026 la dirección necesitaba saber si las finanzas mejoraban frente a 2025 y por qué unas unidades crecían mientras otras caían, antes de aprobar el presupuesto 2027. La información estaba en un reporte de Power BI de 11 hojas que no siempre coincidían entre sí.'],
      ['Lo que hice', 'Extraje cada hoja y la verifiqué contra sus totales. Comparé ingresos y gastos de 2026 con los mismos meses de 2025 por unidad y por sede, reconstruí ingresos y gastos operacionales de 2020 a 2026 para ver la tendencia y, antes de entregar, revisé cada diapositiva contra la fuente.'],
      ['Lo que encontré', 'Los ingresos crecieron 1,6 % y los gastos bajaron 0,9 % frente a 2025, así que el margen de excedente pasó de 1,6 % a 4,0 %. El crecimiento no fue parejo: algunas sedes subieron más de 20 % y otras cayeron, y los ingresos no operacionales bajaron 30 % frente a 2025.'],
      ['Lo que propuse', 'Una presentación de 21 diapositivas para la dirección con tres escenarios de cierre y seis decisiones priorizadas por urgencia, cada una con fecha sugerida. Para una inversión en activos que se está evaluando, sumé un estudio de depreciación a cinco años con supuestos sustentados en el Estatuto Tributario y las NIIF para PYMES, escenarios de vida útil y su efecto en el presupuesto.']
    ],
    herramientas: ['Power BI', 'Excel', 'PowerPoint'],
    metodologia: [ // Funciones
      'Elaboración y seguimiento del presupuesto.',
      'Control del flujo de caja: ingresos, pagos y disponibilidad de recursos.',
      'Preparación de informes financieros para la dirección.'
    ],
    informe: {
      titulo: 'Cómo hice el informe de enero a octubre',
      pasos: [
        'Extracción de las 11 hojas del reporte de Power BI y verificación contra sus totales.',
        'Comparación de ingresos y gastos de 2026 frente a 2025 por unidad y por sede.',
        'Tendencia del excedente frente a los mismos meses de 2020 a 2025.',
        'Revisión de la composición de los pasivos.',
        'Tres escenarios para el cierre del año.'
      ]
    },
    resultados: [
      'Ingresos 1,6 % por encima de 2025 y gastos 0,9 % por debajo, de enero a octubre.',
      'El crecimiento de ingresos no fue parejo: algunas sedes crecieron más de 20 % y otras cayeron.',
      'El margen de excedente pasó de 1,6 % a 4,0 % frente a 2025, mientras los ingresos no operacionales cayeron 30 %.',
      'Identifiqué y documenté diferencias entre hojas del reporte fuente antes de concluir.',
      'Cerré con seis decisiones priorizadas por urgencia, cada una con fecha sugerida.'
    ],
    metas: {
      titulo: 'Mis metas para 2027 como consultor',
      resumen: 'Presupuesto aprobado en enero, informes y flujo de caja cada mes, y un único modelo de datos conciliado.',
      items: [
        ['Enero', 'Presupuesto 2027 por centro de costo, con sus supuestos documentados y aprobado por la dirección.'],
        ['Cada mes', 'Informe de ejecución presupuestal para la dirección, con alerta temprana sobre los centros que se desvíen de su meta.'],
        ['Cada mes', 'Flujo de caja proyectado y actualizado, para anticipar necesidades de liquidez antes de que ocurran.'],
        ['Primer trimestre', 'Plan de seguimiento con los dos centros de costo que concentraron el faltante de ingresos en 2026.'],
        ['Primer semestre', 'Un único modelo de datos en Power BI, conciliado con contabilidad, para que todas las hojas del reporte coincidan.'],
        ['Cada trimestre', 'Seguimiento a las seis decisiones priorizadas en el informe de octubre, con su avance reportado a la dirección.']
      ]
    },
    enlaces: [{ texto: 'Visitar mvv.org.co', url: 'https://mvv.org.co/' }]
  },
  {
    nombre: 'Diagnóstico financiero y rumbo 2027',
    estado: 'profesional',
    cliente: 'Contaduría Albadan Duque',
    sitio: 'https://albadanduque.co',
    rol: 'Consultor financiero',
    periodo: 'Noviembre 2026',
    // Solo porcentajes y múltiplos; sin nombres de los clientes de la firma
    indicadores: {
      titulo: 'Ingreso mensual recurrente de la firma en 2026',
      filas: [['Enero', 35.4], ['Junio', 64.6], ['Agosto', 82.3], ['Diciembre', 100]],
      nota: '100 % = ingreso mensual de diciembre',
      sinAlerta: true
    },
    descripcion: 'Diagnóstico de una firma contable que casi triplicó su ingreso mensual en 2026, y ruta para que sus ingresos de 2027 sean tres veces los de 2026.',
    objetivo: 'Entender de dónde vino el crecimiento de 2026 y qué tendría que pasar para triplicar los ingresos en 2027.',
    caso: [
      ['El reto', 'El ingreso mensual recurrente de la firma creció 182 % entre enero y diciembre de 2026, y los socios se propusieron que los ingresos de 2027 fueran tres veces los de 2026. Solo había un informe preliminar de ingresos; no existía un estado de resultados.'],
      ['Lo que hice', 'Reconstruí el ingreso mes a mes y por cliente, separé lo recurrente de lo extraordinario y construí un modelo de escenarios editable para 2027 (inercia, ritmo actual y meta) que incluye el costo de un plan de referidos y el salario de un socio. También revisé el portafolio y los precios publicados en su sitio web.'],
      ['Lo que encontré', 'El 81 % del crecimiento vino de clientes nuevos y dos clientes concentran el 56 % del ingreso mensual, el principal riesgo. Mantener el ritmo de ventas de 2026 solo llevaría a 2,2 veces: la meta exige un cliente nuevo cada seis semanas con una mensualidad cerca de 35 % mayor. Vendiendo solo el plan de entrada harían falta hasta 6,5 veces más clientes.'],
      ['Lo que propuse', 'Cinco decisiones con fecha: cerrar la contabilidad real, medir horas por cliente, ordenar y subir precios, proteger a los clientes grandes con contratos (bajar el peso de los dos mayores del 56 % al 35 %) y construir un motor de ventas con referidos. Además, cinco mejoras para su sitio web, como mostrar casos reales y un formulario para el diagnóstico gratuito.']
    ],
    herramientas: ['Excel'],
    metodologia: [ // Funciones
      'Reconstrucción del ingreso mensual de 2026 por cliente, a partir del informe preliminar.',
      'Análisis de crecimiento, concentración de clientes y rentabilidad pro forma.',
      'Modelo de escenarios 2027 editable, con plan de referidos y su efecto en el ingreso.',
      'Revisión del portafolio y la propuesta de valor publicados por la firma.'
    ],
    resultados: [
      'Ingreso mensual recurrente: +182 % de enero a diciembre de 2026; el segundo semestre generó 2,6 veces lo del primero.',
      'El 81 % del aumento vino de clientes nuevos (uno cada dos meses) y el 19 % de clientes actuales.',
      'Los dos mayores clientes pesan el 56 % del ingreso mensual y los tres mayores, el 74 %.',
      'Escenarios 2027: sin clientes nuevos, 1,5 veces 2026; al ritmo actual, 2,2 veces; solo el escenario de meta llega a 3 veces.',
      'El límite real será la capacidad de los dos socios: hacia mitad de 2027 probablemente se necesite un auxiliar contable.',
      'Sin estado de resultados no se pueden confirmar márgenes: cerrar la contabilidad real es el primer paso.'
    ],
    enlaces: [{ texto: 'Visitar albadanduque.co', url: 'https://albadanduque.co' }]
  },
];

/* A2b. SERVICIOS ---------------------------------------------------------
   Servicios que ofreces. Cada uno se muestra como tarjeta en "Mis servicios"
   y abre un detalle con un ejemplo hecho con datos simulados.

   resumen:     texto corto de la tarjeta
   paraQue:     qué problema resuelve ("Para qué sirve")
   proceso:     pasos de trabajo ("Cómo trabajo")
   entregables: lo que recibe el cliente ("Qué recibes")
   grafico:     ejemplo con datos simulados (ver GRAFICOS en B5)
   referencia:  opcional, dónde ya lo aplicas en un proyecto real
   aviso:       opcional, nota visible en la tarjeta y en el detalle
   --------------------------------------------------------------------- */
const SERVICIOS = [
  {
    nombre: 'Análisis financiero e indicadores',
    resumen: 'Leo los estados financieros y explico qué está moviendo la rentabilidad, la liquidez y el endeudamiento.',
    paraQue: 'Entender la situación financiera de la organización y saber qué señales vigilar antes de tomar decisiones.',
    herramientas: ['Excel', 'Power BI'],
    proceso: [
      'Estandarización de los estados financieros por periodo.',
      'Análisis vertical y horizontal.',
      'Cálculo de indicadores y descomposición de la rentabilidad.',
      'Interpretación y priorización de hallazgos.'
    ],
    entregables: [
      'Informe breve con los indicadores clave y lo que explica cada uno.',
      'Análisis vertical y horizontal de los estados financieros.',
      'Recomendaciones priorizadas por impacto.'
    ],
    grafico: 'margenes'
  },
  {
    nombre: 'Apalancamiento y estructura de financiación',
    resumen: 'Comparo el costo efectivo y el riesgo de cada alternativa de financiación para decidir con cuál y en qué proporción conviene financiarse.',
    paraQue: 'Elegir la fuente de financiación más conveniente y saber cuánta deuda puede sostener la organización sin poner en riesgo su flujo de caja.',
    herramientas: ['Excel', 'Power BI', 'Python', 'SQL'],
    proceso: [
      'Levantamiento de las alternativas disponibles y sus condiciones: tasa, plazo, comisiones y garantías.',
      'Cálculo del costo efectivo anual de cada una.',
      'Análisis del apalancamiento y de la capacidad de pago frente al flujo de caja.',
      'Comparación de alternativas y recomendación de la estructura.'
    ],
    entregables: [
      'Comparativo del costo efectivo anual de cada alternativa.',
      'Análisis de endeudamiento y capacidad de pago.',
      'Recomendación de la estructura de financiación, con sus supuestos.'
    ],
    grafico: 'financiacion'
  },
  {
    nombre: 'Presupuesto y control de ejecución',
    resumen: 'Elaboro el presupuesto y hago seguimiento entre lo presupuestado y lo ejecutado por rubro y centro de costo.',
    paraQue: 'Detectar a tiempo las desviaciones relevantes y reasignar recursos con información confiable.',
    herramientas: ['Excel', 'Power BI'],
    proceso: [
      'Estructura del presupuesto por rubro y centro de costo.',
      'Cargue y conciliación de la ejecución.',
      'Cálculo de variaciones absolutas y relativas.',
      'Revisión de causas y propuesta de ajustes.'
    ],
    entregables: [
      'Presupuesto por rubro y centro de costo.',
      'Formato de seguimiento con alertas por desviación.',
      'Informe periódico de ejecución para la dirección.'
    ],
    referencia: 'Lo aplico hoy como consultor financiero del Ministerio Verdad y Vida.',
    grafico: 'presupuesto'
  },
  {
    nombre: 'Modelación financiera y análisis de datos',
    resumen: 'Modelos de flujo de caja y escenarios, y análisis estadístico con Python para saber qué supuestos mueven más el resultado.',
    paraQue: 'Comparar alternativas, medir relaciones entre variables e identificar los supuestos críticos antes de comprometer recursos.',
    herramientas: ['Excel', 'Python', 'SQL'],
    proceso: [
      'Limpieza y validación de los datos.',
      'Construcción del flujo de caja base y definición de rangos para cada supuesto.',
      'Análisis de sensibilidad, simulación de escenarios y modelos estadísticos como la regresión.',
      'Lectura del riesgo y documentación reproducible del análisis.'
    ],
    entregables: [
      'Modelo parametrizado en Excel o Python.',
      'Análisis de sensibilidad y escenarios.',
      'Supuestos críticos, su efecto en el resultado y los límites del modelo.'
    ],
    grafico: 'sensibilidad'
  }
];

/* A2c. INDICADORES DE COLOMBIA --------------------------------------------
   Actualizar a mano cuando salga cada dato: valor, periodo y REVISADO, y también
   anterior/comparado (el dato del periodo previo, que define el color).
   mejorSi: 'baja' o 'sube', según qué movimiento se considera mejora.
   La TRM no va aquí: se consulta en vivo (ver cargarTRM).
   --------------------------------------------------------------------- */
const REVISADO = '12 de diciembre de 2026';
const INDICADORES = [
  {
    nombre: 'Inflación anual', valor: '6,62 %', periodo: 'Noviembre de 2026', detalle: 'Variación del IPC en 12 meses',
    anterior: '6,30 %', comparado: 'octubre', mejorSi: 'baja',
    fuente: 'DANE', enlace: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/precios-y-costos/indice-de-precios-al-consumidor-ipc'
  },
  {
    nombre: 'Tasa de interés', valor: '12,25 %', periodo: 'Decisión del 30 de octubre de 2026', detalle: 'Tasa de política monetaria',
    anterior: '12,25 %', comparado: 'la decisión de septiembre', mejorSi: 'baja',
    fuente: 'Banco de la República', enlace: 'https://www.banrep.gov.co/es/comunicados-junta'
  },
  {
    nombre: 'Desempleo', valor: '8,4 %', periodo: 'Octubre de 2026', detalle: 'Tasa de desocupación nacional',
    anterior: '8,0 %', comparado: 'septiembre', mejorSi: 'baja',
    fuente: 'DANE', enlace: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/mercado-laboral/empleo-y-desempleo'
  },
  {
    nombre: 'Crecimiento del PIB', valor: '0,5 %', periodo: 'III trimestre de 2026, preliminar', detalle: 'Frente al mismo trimestre de 2025',
    anterior: '3,6 %', comparado: 'el II trimestre', mejorSi: 'sube',
    fuente: 'DANE', enlace: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/cuentas-nacionales/cuentas-nacionales-trimestrales/pib-informacion-tecnica'
  }
];
/* A3. TRAYECTORIA --------------------------------------------------------
   Escribe las entradas de la más reciente a la más antigua.
   tipo:      'experiencia' | 'formacion' | 'cursos' | 'investigacion'
   pendiente: true mientras la entrada no tenga información real
   enlace:    opcional, por ejemplo la URL de un certificado
   imagen:    opcional, { src, alt, pie, ancho, alto }
   puntos:    opcional, lista de funciones o logros
   items:     opcional, lista de elementos (por ejemplo, certificaciones)
   Los campos con '' simplemente no se muestran.
   --------------------------------------------------------------------- */
const TIPOS = {
  experiencia: 'Experiencia',
  formacion: 'Formación',
  cursos: 'Cursos y certificaciones',
  investigacion: 'Investigación'
};

const TRAYECTORIA = [
  {
    tipo: 'experiencia', pendiente: false,
    fecha: 'Dic 2026 – Actualidad',
    destacado: true,
    titulo: 'OTC Analyst',
    entidad: 'Accenture',
    descripcion: 'Order to Cash, subproceso de aplicación de pagos (Cash Application).',
    puntos: [
      'Conciliación bancaria diaria: cruce de los ingresos recibidos con las facturas emitidas.',
      'Aplicación de los pagos recibidos en el ERP y depuración de saldos y efectivo no asignado.',
      'Apoyo a los cierres contables mensuales y trimestrales para que los registros cuadren.'
    ],
    enlace: ''
  },
  {
    tipo: 'experiencia', pendiente: false,
    fecha: 'Dic 2026 – Actualidad',
    destacado: true,
    titulo: 'Analista Financiero',
    entidad: 'Gerencia de Proyectos Especiales, Alcaldía de Bello, Antioquia',
    descripcion: 'Presupuestos de obra pública para proyectos de infraestructura del municipio, como cerramientos y parques lineales.',
    puntos: [
      'Elaboración de presupuestos de obra: análisis de precios unitarios (APU), memorias de cantidades, insumos y mano de obra.',
      'Cálculo y verificación de AIU e interventoría, y comparación del total frente al tope presupuestal de cada proyecto.',
      'Registro de supuestos y del nivel de soporte de cada precio, para la trazabilidad ante auditoría.',
      'Cronogramas de obra e integración de costos de gestión social, ambiental y SST, y del plan de manejo de tránsito.'
    ],
    imagen: { src: 'assets/images/equipo-alcaldia.webp', ancho: 895, alto: 559,
      alt: 'Tres personas sentadas en una reunión, dos de ellas con chaleco de la Alcaldía de Bello',
      pie: 'Jornada de trabajo, Alcaldía de Bello' },
    enlace: ''
  },
  {
    tipo: 'experiencia', pendiente: false,
    fecha: 'Feb 2025 – Nov 2025',
    destacado: true,
    titulo: 'Analista de Cartera Poblacional',
    entidad: 'ESE Hospital Marco Fidel Suárez',
    descripcion: '',
    puntos: [
      'Gestión y seguimiento de cartera de entidades de salud y aseguradoras.',
      'Revisión, análisis y gestión de glosas, con elaboración y seguimiento de respuestas.',
      'Conciliación de cuentas y validación de soportes.',
      'Seguimiento a procesos de reclamación y recuperación de cartera.',
      'Análisis de información financiera y administrativa para apoyar la gestión de cartera.'
    ],
    imagen: { src: 'assets/images/equipo-hospital.webp', ancho: 960, alto: 600,
      alt: 'Equipo de once personas, la mayoría con uniforme azul oscuro, posando juntas',
      pie: 'Con el equipo de trabajo, ESE Hospital Marco Fidel Suárez' },
    enlace: ''
  },
  {
    tipo: 'experiencia', pendiente: false,
    fecha: 'Ene 2024 – Dic 2024',
    titulo: 'Asistente Administrativo',
    entidad: 'JACAT S.A.S',
    descripcion: 'Organización de expedientes, contratos y documentos legales, radicación y digitalización, y atención al usuario.',
    enlace: ''
  },
  {
    tipo: 'experiencia', pendiente: false,
    fecha: 'Abr 2021 – May 2023',
    titulo: 'Cajero y supervisor',
    entidad: 'La Perla Restaurante',
    descripcion: 'Manejo de caja y personal, gestión de inventarios, pago a proveedores y atención a clientes.',
    enlace: ''
  },
  {
    tipo: 'formacion', pendiente: false,
    fecha: '2025',
    destacado: true,
    titulo: 'Administrador Financiero',
    entidad: 'Fundación Universitaria CEIPA',
    descripcion: '',
    enlace: ''
  },
  // En items: 'detalle' es entidad, fecha y duración; 'enlace' es la URL de verificación.
  {
    tipo: 'cursos', pendiente: false,
    fecha: '', titulo: 'Datos y tecnología', entidad: '', descripcion: '',
    items: [
      { texto: 'SQL TOTAL: bases de datos', detalle: 'Udemy, julio de 2026, 7,5 h', enlace: 'https://ude.my/UC-1b39da11-8ae5-4898-92a5-69bf4c16a760' },
      { texto: 'Power BI TOTAL: analista de datos', detalle: 'Udemy, junio de 2026, 15,5 h', enlace: 'https://ude.my/UC-74871e5e-913d-44b5-bfbe-03012afac0e8' },
      { texto: 'Python para Data Science & Machine Learning', detalle: 'Udemy', enlace: '' },
      { texto: 'Prompt Engineering con ChatGPT (IA) en Negocios y Finanzas', detalle: 'Udemy, mayo de 2026, 36,5 h', enlace: 'https://ude.my/UC-6612fee9-f19a-451a-8864-d6d307f89dec' },
      { texto: 'Transformación Digital y Habilidades Digitales', detalle: 'CEIPA, noviembre de 2025, 30 h', enlace: '' },
      { texto: 'Microsoft Office 2016: Excel', detalle: 'SENA, octubre de 2020, 40 h', enlace: '' }
    ],
    enlace: ''
  },
  {
    tipo: 'cursos', pendiente: false,
    fecha: '', titulo: 'Gestión y negocios', entidad: '', descripcion: '',
    items: [
      { texto: 'Gerente Administrativo y Financiero', detalle: 'Udemy, abril de 2026, 5,5 h', enlace: 'https://ude.my/UC-047e92c7-2ea3-4fda-8b22-b3abbf26e3ab' },
      { texto: 'Diplomado Fortalecimiento en emprendimiento e innovación', detalle: 'Sapiencia, diciembre de 2023, 120 h', enlace: '' },
      { texto: 'Planeación estratégica de negocios electrónicos', detalle: 'SENA, noviembre de 2020, 40 h', enlace: '' },
      { texto: 'Diplomatura en Mercadeo Digital', detalle: 'Universidad Pontificia Bolivariana, abril de 2020, 152 h', enlace: '' }
    ],
    enlace: ''
  },
  {
    tipo: 'cursos', pendiente: false,
    fecha: '', titulo: 'Inglés', entidad: '', descripcion: '',
    items: [
      { texto: 'Nivel B2 (MCER)', detalle: 'TrackTest, Idiomas EAFIT, marzo de 2025', enlace: '' },
      { texto: 'English Dot Works 9', detalle: 'SENA, agosto de 2019, 60 h', enlace: '' }
    ],
    enlace: ''
  },
  {
    tipo: 'investigacion', pendiente: true,
    fecha: 'Año',
    titulo: 'Proyecto de investigación',
    entidad: 'Grupo, semillero o institución',
    descripcion: 'Pregunta de investigación, método y principal aprendizaje.',
    enlace: ''
  }
];

/* =====================================================================
   PARTE B. FUNCIONAMIENTO
   ===================================================================== */

/* B1. UTILIDADES -------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, dec = 0) => v.toLocaleString('es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

let avisoTimer;
function avisar(texto) {
  const el = $('#aviso');
  el.textContent = texto;
  el.classList.add('is-visible');
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => el.classList.remove('is-visible'), 4200);
}

/* B2. DATOS DEL SITIO ----------------------------------------------------- */
// WhatsApp (botón flotante y fila en Contacto): abre el chat con un mensaje inicial
function iniciarWhatsApp() {
  const boton = $('#whatsapp');
  const numero = (SITIO.whatsapp || '').replace(/\D/g, '');
  const enlace = `https://wa.me/${numero}?text=${encodeURIComponent(SITIO.whatsappMensaje || '')}`;
  boton.hidden = !numero;
  $$('[data-wa-item]').forEach((li) => { li.hidden = !numero; });
  if (!numero) return;
  boton.href = enlace;
  $$('[data-wa]').forEach((a) => { a.href = enlace; });
  // Colombia: +57 300 123 4567
  const visible = /^57\d{10}$/.test(numero) ? `+57 ${numero.slice(2, 5)} ${numero.slice(5, 8)} ${numero.slice(8)}` : `+${numero}`;
  $$('[data-wa-texto]').forEach((el) => { el.textContent = visible; });
}

// Verde si mejoró frente al periodo anterior, rojo si empeoró, gris si no cambió
function movimiento(d) {
  const numero = (v) => parseFloat(v.replace(',', '.'));
  const dif = numero(d.valor) - numero(d.anterior);
  if (!dif) return { clase: 'igual', flecha: '=', texto: `= Sin cambio frente a ${d.comparado}` };
  const mejora = (dif < 0) === (d.mejorSi === 'baja');
  return { clase: mejora ? 'mejora' : 'empeora', flecha: dif > 0 ? '▲' : '▼', texto: `${dif > 0 ? '▲ Subió' : '▼ Bajó'} frente a ${d.anterior} en ${d.comparado}` };
}

// Cinta de datos con los indicadores de Colombia: se desplaza despacio y de vez en cuando una cifra
// destella como una cotización que se refresca (solo visual; los valores no cambian).
function iniciarTicker() {
  const cinta = $('.ticker');
  if (!cinta) return;
  const color = { mejora: 'is-alta', empeora: 'is-baja', igual: '' };
  const periodoCorto = (p) => p.replace(/^Decisión del /, '').replace(/ de (\d{4})/, ' $1').replace(', preliminar', ' (prel.)');
  const serie = `<li class="ticker__sello">Colombia</li>
    <li class="ticker__trm">TRM <b class="cinta-trm">…</b> <i class="cinta-trm-mov"></i></li>
    ${INDICADORES.map((d) => {
    const m = movimiento(d);
    return `<li>${esc(d.nombre)} <b class="${color[m.clase]}">${esc(d.valor)}</b> <i class="${color[m.clase]}">${m.flecha}</i> <i>${esc(periodoCorto(d.periodo))}</i></li>`;
  }).join('')}`;
  // Tres series por grupo para llenar pantallas anchas; el segundo grupo hace continuo el giro.
  // A los lectores de pantalla solo se les ofrece la primera serie.
  const oculta = serie.replaceAll('<li', '<li aria-hidden="true"');
  const pista = $('.ticker__track', cinta);
  pista.innerHTML = `<ul class="ticker__grupo">${serie}${oculta}${oculta}</ul><ul class="ticker__grupo" aria-hidden="true">${serie}${serie}${serie}</ul>`;
  const ajustar = () => { pista.style.animationDuration = `${Math.round(pista.firstElementChild.offsetWidth / 45)}s`; };
  ajustar();
  document.fonts?.ready.then(ajustar);

  if (sinMovimiento.matches) return;
  const cifras = $$('b', pista);
  setInterval(() => {
    if (document.hidden || cinta.matches(':hover')) return;
    const caja = cinta.getBoundingClientRect();
    const visibles = cifras.filter((el) => {
      const r = el.getBoundingClientRect();
      return el.isConnected && r.left > caja.left + 40 && r.right < caja.right - 40;
    });
    if (!visibles.length) return;
    const el = visibles[Math.floor(Math.random() * visibles.length)];
    el.classList.remove('is-destello');
    void el.offsetWidth; // Reinicia la animación si se repite la misma cifra
    el.classList.add('is-destello');
  }, 1400);

  cinta.addEventListener('animationend', (e) => e.target.classList.remove('is-destello'));
}

function aplicarDatos() {
  $$('[data-bind]').forEach((el) => { el.textContent = SITIO[el.dataset.bind]; });
  $('#anio').textContent = new Date().getFullYear();

  const nombres = { correo: 'correo', linkedin: 'perfil de LinkedIn', github: 'perfil de GitHub' };

  $$('[data-link]').forEach((a) => {
    const clave = a.dataset.link;
    const valor = SITIO[clave].trim();

    if (valor) {
      a.href = clave === 'correo' ? `mailto:${valor}` : valor;
      if (clave !== 'correo') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      return;
    }
    if (!SITIO.mostrarPendientes) { a.closest('li').hidden = true; return; }

    a.classList.add('is-pending');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      avisar(`Falta el ${nombres[clave]}. Agrégalo en SITIO, dentro de js/main.js.`);
    });
  });

  $$('[data-link-text]').forEach((el) => {
    const valor = SITIO[el.dataset.linkText].trim();
    if (valor) el.textContent = valor.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  });

  // Foto opcional
  if (SITIO.foto) {
    const img = new Image();
    img.src = SITIO.foto;
    img.alt = `Retrato de ${SITIO.nombreCompleto}`;
    img.loading = 'lazy';
    img.width = 696;
    img.height = 870;
    $('#foto').append(img);
    $('#foto').hidden = false;
  }

  // Hoja de vida
  const cv = $('[data-cv]');
  cv.href = SITIO.hojaDeVida.archivo;
  if (SITIO.hojaDeVida.provisional) {
    if (SITIO.mostrarPendientes) {
      const nota = $('[data-cv-note]');
      nota.textContent = 'El PDF actual es provisional. Reemplázalo en assets/documents.';
      nota.hidden = false;
    } else {
      cv.hidden = true;
    }
  }

  // Copiar correo
  const copiar = $('#copiar-correo');
  if (!SITIO.correo) copiar.hidden = true;
  copiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SITIO.correo);
      avisar('Correo copiado.');
    } catch {
      avisar(`No se pudo copiar. El correo es ${SITIO.correo}`);
    }
  });
}

/* B3. NAVEGACIÓN ------------------------------------------------------------ */
function iniciarNavegacion() {
  const cab = $('#cabecera');
  const boton = $('.menu-toggle');
  const enlaces = $$('.nav a').filter((a) => !a.closest('li').hidden);
  const fondo = [$('#contenido'), $('.footer')];
  const escritorio = window.matchMedia('(min-width: 900px)');

  const alternar = (abrir) => {
    cab.classList.toggle('is-open', abrir);
    document.body.classList.toggle('is-locked', abrir);
    boton.setAttribute('aria-expanded', String(abrir));
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    fondo.forEach((el) => { el.inert = abrir; }); // El foco no sale del menú abierto
  };
  boton.addEventListener('click', () => alternar(!cab.classList.contains('is-open')));
  enlaces.forEach((a) => a.addEventListener('click', () => alternar(false)));
  $('.brand').addEventListener('click', () => alternar(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cab.classList.contains('is-open')) { alternar(false); boton.focus(); }
  });
  escritorio.addEventListener('change', () => alternar(false));

  // Estado de la cabecera y sección activa
  const secciones = enlaces.map((a) => $(a.getAttribute('href')));
  let pendiente = false;
  const actualizar = () => {
    pendiente = false;
    cab.classList.toggle('is-scrolled', window.scrollY > 24);

    const linea = window.innerHeight * 0.4;
    let activa = -1;
    secciones.forEach((s, i) => { if (s.getBoundingClientRect().top <= linea) activa = i; });
    const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (alFinal && window.scrollY > 0) activa = secciones.length - 1;

    enlaces.forEach((a, i) => {
      if (i === activa) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  actualizar();
}

/* B5. GRÁFICOS DE PROYECTOS (Chart.js) ---------------------------------------------
   Todas las cifras son simuladas. Cada gráfico define su título, la tabla
   de datos equivalente y la configuración.
   ------------------------------------------------------------------------------- */
// Copia local de Chart.js 4.4.4 (paquete oficial de npm, hash verificado): no depende de un CDN externo
const CHART_URL = 'assets/vendor/chart.umd.js';
const COLOR = { azul: '#1D4ED8', teal: '#0D9488', navy: '#0B1220', texto: '#475569', rejilla: '#E2E8F0' };

const DATOS = {
  anios: ['Año 1', 'Año 2', 'Año 3', 'Año 4', 'Año 5'],
  operativo: [11.2, 12.6, 12.1, 14.3, 15.8],
  neto: [5.4, 6.3, 5.6, 7.7, 8.9],
  alternativas: ['Crédito', 'Leasing', 'Factoring', 'Socios'],
  costo: [15.8, 13.9, 19.5, 22],
  dispersion: [[8, 41], [11, 46], [13, 44], [15, 53], [18, 51], [20, 60], [23, 57], [25, 66], [27, 63], [30, 72], [33, 69], [35, 78], [38, 74], [41, 85], [44, 82], [47, 91]],
  variables: ['Precio', 'Volumen', 'Costo variable', 'Tasa de descuento', 'Gasto fijo'],
  baja: [-38, -24, 21, 13, 8],
  sube: [38, 24, -21, -12, -8],
  rubros: ['Personal', 'Operación', 'Tecnología', 'Mercadeo', 'Formación'],
  presupuesto: [180, 120, 75, 60, 25],
  ejecutado: [176, 134, 69, 66, 18],
  // Portafolio: [volatilidad %, rentabilidad esperada %] de tres activos genéricos
  activos: [['Renta fija', 4, 5], ['Acciones locales', 14, 9], ['Acciones globales', 19, 12]],
  frontera: [[3.9, 5.3], [4.0, 5.5], [4.3, 6.0], [5.1, 6.5], [6.0, 7.0], [7.0, 7.5], [8.2, 8.0], [9.4, 8.5], [10.6, 9.0], [11.8, 9.5], [13.1, 10.0], [14.4, 10.5], [15.7, 11.0], [17.1, 11.5], [18.9, 12.0]],
  combinaciones: [[9.8, 8.5], [14.8, 10.5], [13.6, 9.5], [10.5, 8.8], [12.0, 9.5], [12.9, 9.3], [10.3, 8.1], [13.6, 10.0], [5.5, 6.7], [5.4, 6.3], [8.0, 7.8], [16.7, 11.2], [11.1, 8.9], [4.4, 6.0], [13.4, 10.0], [15.0, 10.7], [9.1, 8.0], [8.7, 8.2], [13.2, 9.6], [10.7, 8.9], [8.8, 8.0], [6.0, 7.0], [5.0, 6.1], [12.7, 9.7], [13.7, 9.2], [11.0, 9.0], [13.5, 9.2], [11.3, 9.2], [12.9, 9.8], [15.6, 10.7], [14.4, 10.4], [15.1, 10.7], [11.2, 8.3], [12.3, 9.4], [16.3, 11.1], [10.6, 9.0], [14.2, 10.4], [10.8, 8.2], [12.4, 9.2], [7.7, 7.7], [6.6, 7.2], [12.4, 9.6], [14.0, 10.3], [11.2, 8.5], [9.7, 8.4], [17.2, 11.5], [5.9, 6.8], [11.7, 9.4], [11.6, 8.4], [14.6, 10.4], [5.6, 6.6], [9.4, 8.4], [6.2, 6.9], [5.0, 6.4]]
};

function regresion(pares) {
  const n = pares.length;
  const mx = pares.reduce((a, [x]) => a + x, 0) / n;
  const my = pares.reduce((a, [, y]) => a + y, 0) / n;
  const b = pares.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / pares.reduce((a, [x]) => a + (x - mx) ** 2, 0);
  return { a: my - b * mx, b };
}

function opciones(extra = {}) {
  const { x = {}, y = {}, plugins = {}, ...resto } = extra;
  const eje = { border: { display: false }, ticks: { color: COLOR.texto, font: { size: 12 }, maxRotation: 0, autoSkipPadding: 12, padding: 6 }, grid: { color: COLOR.rejilla, drawTicks: false } };
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: sinMovimiento.matches ? false : { duration: 800 },
    interaction: { mode: 'index', intersect: false },
    ...resto,
    plugins: {
      legend: { align: 'start', labels: { usePointStyle: true, boxHeight: 7, color: COLOR.texto, font: { size: 12, weight: 600 }, padding: 12 } },
      tooltip: { backgroundColor: COLOR.navy, padding: 10, cornerRadius: 6, usePointStyle: true, boxPadding: 6, titleFont: { size: 12 }, bodyFont: { size: 12 } },
      ...plugins
    },
    scales: {
      x: { ...eje, ...x, ticks: { ...eje.ticks, ...x.ticks }, grid: { ...eje.grid, ...x.grid }, title: { color: COLOR.texto, ...x.title } },
      y: { ...eje, ...y, ticks: { ...eje.ticks, ...y.ticks }, grid: { ...eje.grid, ...y.grid }, title: { color: COLOR.texto, ...y.title } }
    }
  };
}

const etiqueta = (sufijo) => ({ callbacks: { label: (c) => ` ${c.dataset.label}: ${num(c.parsed.y, 1)}${sufijo}` } });
const tooltip = (base, extra) => ({ ...base.plugins.tooltip, ...extra });

function conTooltip(op, extra) {
  op.plugins.tooltip = tooltip(op, extra);
  return op;
}

const GRAFICOS = {
  margenes: {
    titulo: 'Margen operativo y neto, % de ingresos (simulado)',
    tabla: () => [['Periodo', 'Margen operativo %', 'Margen neto %'], ...DATOS.anios.map((a, i) => [a, num(DATOS.operativo[i], 1), num(DATOS.neto[i], 1)])],
    config: () => {
      const serie = (label, data, color, punto) => ({ label, data, borderColor: color, backgroundColor: color, borderWidth: 2, pointStyle: punto, pointRadius: 4, pointHoverRadius: 6, tension: 0.25 });
      return {
        type: 'line',
        data: { labels: DATOS.anios, datasets: [serie('Operativo', DATOS.operativo, COLOR.azul, 'circle'), serie('Neto', DATOS.neto, COLOR.teal, 'rectRot')] },
        options: conTooltip(opciones({ x: { offset: true, grid: { display: false } }, y: { beginAtZero: true, ticks: { callback: (v) => `${v} %`, maxTicksLimit: 5 } } }), etiqueta(' %'))
      };
    }
  },

  financiacion: {
    titulo: 'Costo efectivo anual de cada alternativa, % (simulado)',
    kpis: () => {
      const min = Math.min(...DATOS.costo);
      const max = Math.max(...DATOS.costo);
      return [['Menor, %', num(min, 1)], ['Mayor, %', num(max, 1)], ['Brecha', num(max - min, 1)]];
    },
    tabla: () => [['Alternativa', 'Costo efectivo anual %'], ...DATOS.alternativas.map((a, i) => [a, num(DATOS.costo[i], 1)])],
    config: () => {
      const menor = DATOS.costo.indexOf(Math.min(...DATOS.costo));
      return {
        type: 'bar',
        data: { labels: DATOS.alternativas, datasets: [{ label: 'Costo efectivo anual', data: DATOS.costo, backgroundColor: DATOS.costo.map((_, i) => (i === menor ? COLOR.teal : COLOR.azul)), borderRadius: 3, barPercentage: 0.6, maxBarThickness: 44 }] },
        options: conTooltip(opciones({ plugins: { legend: { display: false } }, x: { grid: { display: false } }, y: { beginAtZero: true, max: 25, ticks: { stepSize: 5, callback: (v) => `${v} %` } } }), etiqueta(' %'))
      };
    }
  },

  regresion: {
    titulo: 'Ingresos según inversión comercial, millones (simulado)',
    tabla: () => [['Inversión', 'Ingresos'], ...DATOS.dispersion.map(([x, y]) => [num(x), num(y)])],
    config: () => {
      const { a, b } = regresion(DATOS.dispersion);
      const punta = (x) => ({ x, y: a + b * x });
      return {
        type: 'scatter',
        data: {
          datasets: [
            { label: 'Observaciones', data: DATOS.dispersion.map(([x, y]) => ({ x, y })), backgroundColor: COLOR.azul, borderColor: '#F8FAFC', borderWidth: 1.5, pointRadius: 5, pointHoverRadius: 7 },
            { label: 'Tendencia', type: 'line', data: [punta(5), punta(50)], borderColor: COLOR.teal, backgroundColor: COLOR.teal, borderWidth: 2, pointRadius: 0, pointHitRadius: 0, pointStyle: 'line' }
          ]
        },
        options: conTooltip(
          opciones({ interaction: { mode: 'nearest', intersect: false }, x: { min: 0, max: 50, grid: { display: false }, ticks: { maxTicksLimit: 6 } }, y: { beginAtZero: true, ticks: { maxTicksLimit: 5 } } }),
          { filter: (c) => c.datasetIndex === 0, callbacks: { label: (c) => ` Inversión ${num(c.parsed.x)}, ingresos ${num(c.parsed.y)}` } }
        )
      };
    }
  },

  sensibilidad: {
    titulo: 'Cambio en el VPN ante ±10 %, millones (simulado)',
    tabla: () => [['Variable', 'Si baja 10 %', 'Si sube 10 %'], ...DATOS.variables.map((v, i) => [v, num(DATOS.baja[i]), num(DATOS.sube[i])])],
    config: () => {
      const serie = (label, data, color) => ({ label, data, backgroundColor: color, borderRadius: 3, barPercentage: 0.8, categoryPercentage: 0.8, grouped: false, maxBarThickness: 20 });
      return {
        type: 'bar',
        data: { labels: DATOS.variables, datasets: [serie('Baja 10 %', DATOS.baja, COLOR.teal), serie('Sube 10 %', DATOS.sube, COLOR.azul)] },
        options: conTooltip(
          opciones({ indexAxis: 'y', interaction: { mode: 'index', axis: 'y', intersect: false }, x: { min: -40, max: 40, ticks: { stepSize: 20 } }, y: { grid: { display: false } } }),
          { callbacks: { label: (c) => ` ${c.dataset.label}: ${c.parsed.x > 0 ? '+' : '−'}${num(Math.abs(c.parsed.x))}` } }
        )
      };
    }
  },

  presupuesto: {
    titulo: 'Ejecutado frente a presupuesto, millones (simulado)',
    tabla: () => [['Rubro', 'Presupuesto', 'Ejecutado', 'Variación'], ...DATOS.rubros.map((r, i) => {
      const d = DATOS.ejecutado[i] - DATOS.presupuesto[i];
      return [r, num(DATOS.presupuesto[i]), num(DATOS.ejecutado[i]), `${d > 0 ? '+' : '−'}${num(Math.abs(d))}`];
    })],
    config: () => ({
      type: 'bar',
      data: {
        labels: DATOS.rubros,
        datasets: [
          { label: 'Presupuesto', type: 'line', data: DATOS.presupuesto, showLine: false, pointStyle: 'line', rotation: 90, pointRadius: 11, pointHoverRadius: 11, borderColor: COLOR.navy, backgroundColor: COLOR.navy, pointBorderWidth: 3, pointHoverBorderWidth: 3 },
          { label: 'Ejecutado', data: DATOS.ejecutado, backgroundColor: COLOR.azul, borderRadius: 3, barPercentage: 0.6, maxBarThickness: 16 }
        ]
      },
      options: conTooltip(
        opciones({ indexAxis: 'y', interaction: { mode: 'index', axis: 'y', intersect: false }, x: { beginAtZero: true, max: 200, ticks: { stepSize: 50 } }, y: { grid: { display: false } } }),
        { callbacks: { label: (c) => ` ${c.dataset.label}: ${num(c.parsed.x)}` } }
      )
    })
  },

  portafolio: {
    titulo: 'Rentabilidad esperada según volatilidad anual, % (simulado)',
    tabla: () => [['Portafolio', 'Volatilidad %', 'Rentabilidad esperada %'],
      ...DATOS.activos.map(([n, r, m]) => [`${n} (100 %)`, num(r, 1), num(m, 1)]),
      ...DATOS.frontera.map(([r, m], i) => [i ? `Frontera ${i}` : 'Mínimo riesgo', num(r, 1), num(m, 1)])],
    config: () => {
      const xy = ([x, y]) => ({ x, y });
      return {
        type: 'scatter',
        data: {
          datasets: [
            { label: 'Frontera eficiente', type: 'line', data: DATOS.frontera.map(xy), borderColor: COLOR.teal, backgroundColor: COLOR.teal, borderWidth: 2, pointRadius: 0, pointHoverRadius: 5, pointHitRadius: 6, tension: 0.3, pointStyle: 'line', order: 1 },
            { label: 'Activos', data: DATOS.activos.map(([n, x, y]) => ({ x, y, n })), backgroundColor: COLOR.navy, borderColor: '#F8FAFC', borderWidth: 2, pointStyle: 'rectRot', pointRadius: 7, pointHoverRadius: 9, order: 0 },
            { label: 'Combinaciones posibles', data: DATOS.combinaciones.map(xy), backgroundColor: 'rgba(29, 78, 216, .28)', borderWidth: 0, pointRadius: 3.5, pointHoverRadius: 5, order: 2 }
          ]
        },
        options: conTooltip(
          opciones({ interaction: { mode: 'nearest', intersect: true }, x: { min: 0, max: 20, grid: { display: false }, ticks: { stepSize: 5, callback: (v) => `${v} %` } }, y: { min: 4, max: 13, ticks: { stepSize: 2, callback: (v) => `${v} %` } } }),
          { callbacks: { label: (c) => ` ${c.raw.n || c.dataset.label}: riesgo ${num(c.parsed.x, 1)} %, rentabilidad ${num(c.parsed.y, 1)} %` } }
        )
      };
    }
  }
};

let chartPromesa;
function cargarChart() {
  chartPromesa ??= new Promise((ok, error) => {
    const s = document.createElement('script');
    s.src = CHART_URL;
    s.onload = () => {
      window.Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
      ok(window.Chart);
    };
    s.onerror = () => { chartPromesa = undefined; error(new Error('Chart.js no disponible')); };
    document.head.append(s);
  });
  return chartPromesa;
}

async function pintarGrafico(canvas) {
  const def = GRAFICOS[canvas.dataset.grafico];
  try {
    const Chart = await cargarChart();
    if (!canvas.isConnected || Chart.getChart(canvas)) return;
    new Chart(canvas, def.config());
  } catch {
    const caja = canvas.parentElement;
    caja.classList.add('chart-box--fallback');
    caja.textContent = 'El gráfico no se pudo cargar. Revisa la conexión a internet.';
  }
}

/* B6. PROYECTOS Y DETALLE --------------------------------------------------------- */
const ESTADOS = {
  profesional: ['Proyecto profesional', 'tag tag--live'],
  demostrativo: ['Proyecto demostrativo', 'tag'],
  servicio: ['Servicio', 'tag'],
  pendiente: ['Pendiente de completar', 'tag tag--pending'],
  publicado: ['Publicado', 'tag tag--live']
};

const estadoHTML = (p) => {
  const [texto, clase] = ESTADOS[p.estado] || ESTADOS.pendiente;
  return `<span class="${clase}">${texto}</span>`;
};

const esProfesional = (p) => p.estado === 'profesional';

// Ficha de un proyecto profesional: cliente, rol, periodo y ejes del trabajo
function fichaHTML(p) {
  const fila = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
  const periodo = esc(p.periodo || '') + (p.enCurso ? ' <span class="ficha__live">En curso</span>' : '');
  const ind = p.indicadores;
  const pct = (v) => v.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
  const logo = p.logo ? `<div class="ficha__logo"><img src="${esc(p.logo)}" alt="Logo de ${esc(p.cliente || p.nombre)}" width="245" height="180" loading="lazy"></div>` : '';
  const cliente = p.cliente && p.sitio
    ? `<a class="ficha__sitio" href="${esc(p.sitio)}" target="_blank" rel="noopener">${esc(p.cliente)}</a>`
    : esc(p.cliente || '');
  return `${logo}<dl class="ficha">${fila('Cliente', cliente)}${fila('Rol', esc(p.rol || ''))}${fila('Periodo', periodo)}</dl>
    ${ind ? `<figure class="ficha__barras">
      <figcaption>${esc(ind.titulo)}</figcaption>
      <dl>${ind.filas.map(([k, v]) => `<div${!ind.sinAlerta && v < 75 ? ' class="is-baja"' : ''}><dt>${esc(k)}</dt><dd><span class="ficha__pista"><span style="width:${Math.min(v, 100)}%"></span></span><b aria-hidden="true">${pct(v)}</b><span class="sr-only">${pct(v)}</span></dd></div>`).join('')}</dl>
      <p>${esc(ind.nota || '100 % = lo presupuestado')}</p>
    </figure>`
    : p.ejes?.length ? `<ol class="ficha__ejes" aria-label="Ejes del trabajo">${p.ejes.map((e) => `<li>${esc(e)}</li>`).join('')}</ol>` : ''}`;
}

function visualHTML(p) {
  if (esProfesional(p)) return fichaHTML(p);
  if (p.imagen) return `<img src="${esc(p.imagen)}" alt="${esc(p.imagenAlt || p.nombre)}" loading="lazy">`;
  const g = GRAFICOS[p.grafico];
  if (!g) return '';
  const kpis = g.kpis ? `<dl class="kpis">${g.kpis().map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
  return `<p class="chart-title">${g.titulo}</p>${kpis}
    <div class="chart-box"><canvas data-grafico="${p.grafico}" role="img" aria-label="${esc(g.titulo)}. Los datos están en la tabla del detalle."></canvas></div>`;
}

function tablaHTML(p) {
  const g = GRAFICOS[p.grafico];
  if (esProfesional(p) || p.imagen || !g) return '';
  const [cab, ...filas] = g.tabla();
  return `<details class="data-table"><summary>Ver datos en tabla</summary><div class="data-table__scroll" tabindex="0" role="region" aria-label="Datos del gráfico"><table>
    <thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${filas.map(([f, ...r]) => `<tr><th scope="row">${f}</th>${r.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div></details>`;
}

const listaHTML = (l) => `<ul>${l.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const herramientasHTML = (p) => `<ul class="project__tools" aria-label="Herramientas">${p.herramientas.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`;
const ejemploHTML = (p) => `<p class="ejemplo">Ejemplo con datos simulados</p>${visualHTML(p)}`;

// Tarjeta de proyecto (i = posición en la lista de proyectos visibles)
const tarjetaProyecto = (p, i) => `
  <article class="project${esProfesional(p) ? ' project--featured' : ''}" data-reveal data-i="${i}">
    <div class="project__visual${esProfesional(p) ? ' is-ficha' : ''}">${visualHTML(p)}</div>
    <div class="project__body">
      ${estadoHTML(p)}
      <h3>${esc(p.nombre)}</h3>
      <p>${esc(p.descripcion)}</p>
      ${herramientasHTML(p)}
      ${p.metas?.resumen ? `<p class="project__metas"><span>Metas 2027</span>${esc(p.metas.resumen)}</p>` : ''}
      <button class="project__more" type="button" aria-haspopup="dialog" aria-label="${p.caso?.length ? 'Ver el caso completo' : 'Detalles del proyecto'}: ${esc(p.nombre)}">${p.caso?.length ? 'Ver el caso completo' : 'Detalles del proyecto'} ${icon('arrow-up-right')}</button>
    </div>
  </article>`;

// Tarjeta de servicio (i = posición en SERVICIOS)
const tarjetaServicio = (s, i) => `
  <article class="project service" data-reveal data-i="${i}">
    <div class="project__visual">${ejemploHTML(s)}</div>
    <div class="project__body">
      ${estadoHTML({ estado: 'servicio' })}
      <h3>${esc(s.nombre)}</h3>
      <p>${esc(s.resumen)}</p>
      ${herramientasHTML(s)}
      ${s.aviso ? `<p class="service__aviso">${esc(s.aviso)}</p>` : ''}
      <button class="project__more" type="button" aria-haspopup="dialog" aria-label="Detalles del servicio: ${esc(s.nombre)}">Detalles del servicio ${icon('arrow-up-right')}</button>
    </div>
  </article>`;

// Carga cada gráfico cuando su tarjeta se acerca a la pantalla
function observarGraficos(contenedor) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      pintarGrafico(en.target);
    });
  }, { rootMargin: '500px 0px' });
  $$('canvas', contenedor).forEach((c) => obs.observe(c));
}

// Persigue un valor de 0 a 1 con suavizado y tope de velocidad: lo ligado al scroll nunca salta
function seguidorSuave(pintar, tope, rapidez) {
  let meta = 0;
  let actual = 0;
  let corriendo = false;
  let ultimo = 0;
  const seguir = (t) => {
    const dt = Math.max(0, Math.min(64, t - ultimo)) / 1000;
    ultimo = Math.max(ultimo, t);
    const paso = (meta - actual) * (1 - Math.exp(-dt * rapidez));
    actual += Math.max(-tope * dt, Math.min(tope * dt, paso));
    if (Math.abs(meta - actual) < 0.002) actual = meta;
    pintar(actual);
    if (actual !== meta && !document.hidden) requestAnimationFrame(seguir);
    else corriendo = false;
  };
  return (nueva) => {
    meta = nueva;
    if (corriendo || meta === actual) return;
    corriendo = true;
    ultimo = performance.now();
    requestAnimationFrame(seguir);
  };
}

// "Mis servicios" con vida, al ritmo del scroll: cada gráfico se construye a medida que bajas y su
// tarjeta se endereza en 3D. Con mouse, además, se inclina siguiendo el cursor y puede redibujarse.
const REVELAR = { // Descubre los datos según c.$avance, dejando quietos ejes y leyenda
  id: 'revelar',
  beforeDatasetsDraw(c) {
    const k = c.$avance ?? 0;
    if (k >= 1) return;
    const a = c.chartArea;
    c.ctx.save();
    c.ctx.beginPath();
    if (c.$vertical) { // Barras verticales: crecen desde la base
      const alto = (a.height + 8) * k;
      c.ctx.rect(a.left - 8, a.bottom - alto, a.width + 16, alto);
    } else c.ctx.rect(a.left - 8, a.top - 8, (a.width + 16) * k, a.height + 16);
    c.ctx.clip();
    c.$recortado = true;
  },
  afterDatasetsDraw(c) {
    if (c.$recortado) { c.ctx.restore(); c.$recortado = false; }
  }
};

function descubrir(chart, duracion, alTerminar) {
  const inicio = performance.now();
  const paso = (t) => {
    if (!chart.canvas?.isConnected) return;
    const k = Math.min(1, Math.max(0, (t - inicio) / duracion));
    chart.$avance = 1 - (1 - k) ** 3;
    chart.draw();
    if (k < 1) requestAnimationFrame(paso);
    else alTerminar();
  };
  chart.$avance = 0;
  chart.draw();
  requestAnimationFrame(paso);
}

async function crearGraficoServicio(tarjeta) {
  const { canvas } = tarjeta;
  try {
    const Chart = await cargarChart();
    if (!canvas.isConnected || Chart.getChart(canvas)) return;
    const config = GRAFICOS[canvas.dataset.grafico].config();
    config.options.animation = false;
    config.plugins = [REVELAR];
    tarjeta.chart = new Chart(canvas, config);
    tarjeta.chart.$vertical = config.type === 'bar' && config.options.indexAxis !== 'y';
    tarjeta.chart.$avance = tarjeta.p;
    tarjeta.chart.draw();
  } catch {
    const caja = canvas.parentElement;
    caja.classList.add('chart-box--fallback');
    caja.textContent = 'El gráfico no se pudo cargar. Revisa la conexión a internet.';
  }
}

function iniciarServiciosVivos(contenedor) {
  if (sinMovimiento.matches) { observarGraficos(contenedor); return; }

  const INCLINA = 4; // grados como máximo con el mouse
  let ultimoScroll = 0;
  window.addEventListener('scroll', () => { ultimoScroll = performance.now(); }, { passive: true });

  const tarjetas = $$('.service', contenedor).map((el) => {
    const t = { el, canvas: $('canvas', el), chart: null, p: 0, mx: 0, my: 0, repitiendo: false };
    const colocar = () => {
      const falta = 1 - t.p;
      const conMouse = t.mx !== 0 || t.my !== 0;
      el.style.transform = falta < 0.001 && !conMouse ? ''
        : `perspective(1000px) translateY(${(falta * 48 - (conMouse ? 4 : 0)).toFixed(1)}px) rotateX(${(falta * 10 - t.my * INCLINA * 2).toFixed(2)}deg) rotateY(${(t.mx * INCLINA * 2).toFixed(2)}deg)`;
    };
    const dibujar = () => {
      if (!t.chart || t.repitiendo) return;
      t.chart.$avance = t.p;
      t.chart.draw();
    };
    t.mover = seguidorSuave((p) => { t.p = p; colocar(); dibujar(); }, 1.1, 5);
    colocar();

    el.addEventListener('pointerenter', (e) => {
      // Solo si el gráfico ya está completo y no es el scroll el que pasa la tarjeta bajo el cursor
      if (e.pointerType !== 'mouse' || !t.chart || t.repitiendo || t.p < 1 || performance.now() - ultimoScroll < 300) return;
      t.repitiendo = true;
      descubrir(t.chart, 1100, () => { t.repitiendo = false; dibujar(); });
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      t.mx = (e.clientX - r.left) / r.width - 0.5;
      t.my = (e.clientY - r.top) / r.height - 0.5;
      colocar();
    });
    el.addEventListener('pointerleave', () => { t.mx = 0; t.my = 0; colocar(); });
    return t;
  });

  // El gráfico se crea antes de llegar; cuánto se ve lo decide el scroll
  const cerca = new IntersectionObserver((entradas) => entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    cerca.unobserve(en.target);
    crearGraficoServicio(tarjetas.find((t) => t.canvas === en.target));
  }), { rootMargin: '600px 0px' });
  tarjetas.forEach((t) => { if (t.canvas) cerca.observe(t.canvas); });

  alScroll(() => {
    const vh = window.innerHeight;
    const lista = contenedor.getBoundingClientRect();
    tarjetas.forEach((t) => {
      // Posición sin contar la propia animación (offsetTop ignora transformaciones)
      const propio = t.el.offsetParent === contenedor;
      const arriba = lista.top + t.el.offsetTop - (propio ? 0 : contenedor.offsetTop);
      const izquierda = t.el.offsetLeft - (propio ? 0 : contenedor.offsetLeft);
      // En celular las tarjetas van en una fila deslizable: todas se completan a la vez
      const deslizable = contenedor.scrollWidth > contenedor.clientWidth + 4;
      const turno = deslizable ? 0 : (izquierda / (lista.width || 1)) * vh * 0.08; // La columna izquierda va primero
      t.mover(limitar((vh * 0.95 - arriba - turno) / (vh * 0.32)));
    });
  });
}

function iniciarProyectos() {
  const lista = $('#lista-proyectos');
  const destacados = $('#proyectos-destacados');
  const visibles = PROYECTOS.filter((p) => SITIO.mostrarPendientes || p.estado !== 'pendiente');

  // Los proyectos profesionales van primero y separados de los demostrativos
  const profesionales = visibles.filter(esProfesional);
  const demos = visibles.filter((p) => !esProfesional(p));
  destacados.innerHTML = profesionales.map((p) => tarjetaProyecto(p, visibles.indexOf(p))).join('');
  destacados.hidden = !profesionales.length;
  lista.innerHTML = demos.map((p) => tarjetaProyecto(p, visibles.indexOf(p))).join('');
  lista.hidden = !demos.length;
  $('#rotulo-demos').hidden = !(profesionales.length && demos.length);

  $('#proyectos').addEventListener('click', (e) => {
    if (e.target.closest('a[href^="http"]')) return;   // el enlace al sitio del cliente no abre el detalle
    const tarjeta = e.target.closest('.project');
    if (tarjeta) abrirDetalle(visibles[+tarjeta.dataset.i], $('.project__more', tarjeta));
  });
  observarGraficos(lista);

  // Servicios
  const servicios = $('#lista-servicios');
  servicios.innerHTML = SERVICIOS.map(tarjetaServicio).join('');
  servicios.addEventListener('click', (e) => {
    const tarjeta = e.target.closest('.service');
    if (tarjeta) abrirServicio(SERVICIOS[+tarjeta.dataset.i], $('.project__more', tarjeta));
  });
  iniciarServiciosVivos(servicios);

  // Cierre del detalle: botón, clic fuera o Esc (nativo)
  const modal = $('#modal');
  $('.modal__close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    const r = modal.getBoundingClientRect();
    const fuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (e.target === modal && fuera) modal.close();
    // "Solicitar este servicio" cierra el detalle y baja a Contacto
    if (e.target.closest('[data-cerrar]')) { modal.origen = null; modal.close(); }
  });
  modal.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    $$('canvas', modal).forEach((c) => window.Chart?.getChart(c)?.destroy());
    modal.origen?.focus({ preventScroll: true });
  });
}

function mostrarDetalle(html, origen) {
  const modal = $('#modal');
  $('#modal-cuerpo').innerHTML = html;
  modal.origen = origen;
  document.body.classList.add('is-locked');
  modal.showModal();
  modal.scrollTop = 0;
  $$('canvas', modal).forEach(pintarGrafico);
}

function abrirDetalle(p, origen) {
  const visual = visualHTML(p);
  const resultados = p.resultados.length
    ? `<h3>${esProfesional(p) ? 'Hallazgos principales' : 'Resultados y aprendizajes'}</h3>${listaHTML(p.resultados)}`
    : esProfesional(p) ? ''
    : `<h3>Resultado esperado</h3><p>${esc(p.resultadoEsperado || 'Por definir.')}</p>${SITIO.mostrarPendientes ? '<p><span class="tag tag--pending">Resultados por completar</span></p>' : ''}`;
  const enlaces = p.enlaces.length
    ? `<div class="modal__links">${p.enlaces.map((l) => `<a class="btn btn--line" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.texto)} ${icon('arrow-up-right')}</a>`).join('')}</div>`
    : SITIO.mostrarPendientes ? '<div class="modal__links"><span class="tag tag--pending">Enlace al repositorio por completar</span></div>' : '';

  mostrarDetalle(`
    ${estadoHTML(p)}
    <h2 id="modal-titulo">${esc(p.nombre)}</h2>
    <p class="modal__lead">${esc(p.descripcion)}</p>
    ${visual ? `<div class="modal__visual${esProfesional(p) ? ' is-ficha' : ''}">${visual}</div>${tablaHTML(p)}` : ''}
    ${p.caso?.length ? `<section class="caso" aria-labelledby="caso-titulo"><h3 id="caso-titulo">El caso, en ${p.caso.length} pasos</h3>
      <ol class="caso__pasos">${p.caso.map(([etapa, texto], i) => `<li><span class="caso__etapa">${String(i + 1).padStart(2, '0')} · ${esc(etapa)}</span><p>${esc(texto)}</p></li>`).join('')}</ol></section>` : ''}
    <div class="modal__facts">
      <div><h3>Objetivo</h3><p>${esc(p.objetivo)}</p></div>
      <div><h3>Herramientas</h3><p>${p.herramientas.map(esc).join(', ')}</p></div>
      <div><h3>${esProfesional(p) ? 'Funciones' : 'Metodología'}</h3>${listaHTML(p.metodologia)}</div>
      ${p.informe && !p.caso?.length ? `<div><h3>${esc(p.informe.titulo)}</h3>${listaHTML(p.informe.pasos)}</div>` : ''}
      ${resultados ? `<div class="${esProfesional(p) ? 'modal__facts-wide' : ''}">${resultados}</div>` : ''}
      ${p.metas?.items.length ? `<div class="modal__facts-wide"><h3>${esc(p.metas.titulo)}</h3>
        <ol class="metas">${p.metas.items.map(([plazo, meta]) => `<li><span class="metas__plazo">${esc(plazo)}</span><span>${esc(meta)}</span></li>`).join('')}</ol></div>` : ''}
    </div>
    ${enlaces}`, origen);
}

function abrirServicio(s, origen) {
  mostrarDetalle(`
    ${estadoHTML({ estado: 'servicio' })}
    <h2 id="modal-titulo">${esc(s.nombre)}</h2>
    <p class="modal__lead">${esc(s.resumen)}</p>
    ${s.aviso ? `<p class="service__aviso service__aviso--modal">${esc(s.aviso)}</p>` : ''}
    <div class="modal__visual">${ejemploHTML(s)}</div>${tablaHTML(s)}
    <div class="modal__facts">
      <div><h3>Para qué sirve</h3><p>${esc(s.paraQue)}</p></div>
      <div><h3>Herramientas</h3><p>${s.herramientas.map(esc).join(', ')}</p></div>
      <div><h3>Cómo trabajo</h3>${listaHTML(s.proceso)}</div>
      <div><h3>Qué recibes</h3>${listaHTML(s.entregables)}</div>
      ${s.referencia ? `<div class="modal__facts-wide"><p class="service__ref">${esc(s.referencia)}</p></div>` : ''}
    </div>
    <div class="modal__links"><a class="btn btn--primary" href="#contacto" data-cerrar>Solicitar este servicio ${icon('arrow-down')}</a></div>`, origen);
}

/* B7. TRAYECTORIA -------------------------------------------------------------------- */
function iniciarTrayectoria() {
  const lista = $('#linea-tiempo');
  const filtros = $('#filtros');
  const entradas = TRAYECTORIA.filter((e) => SITIO.mostrarPendientes || !e.pendiente);

  if (!entradas.length) { // Sin entradas reales y con lo pendiente oculto, no se muestra la sección
    $('#trayectoria').hidden = true;
    $('.nav a[href="#trayectoria"]').closest('li').hidden = true;
    return;
  }

  const itemHTML = (i) => {
    const ver = i.enlace ? `<a href="${esc(i.enlace)}" target="_blank" rel="noopener noreferrer" aria-label="Verificar certificado: ${esc(i.texto)}">Verificar certificado</a>` : '';
    return `<li><strong>${esc(i.texto)}</strong>${i.detalle ? `<span>${esc(i.detalle)}</span>` : ''}${ver}</li>`;
  };

  // En celular las funciones van plegadas para que las tarjetas queden parejas
  const angosta = window.matchMedia('(max-width: 639px)');
  angosta.addEventListener('change', () => $$('.entry__funciones', lista).forEach((d) => { d.open = !angosta.matches; }));
  let completa = false;
  const ocultas = entradas.filter((e) => !e.destacado).length;
  const mas = document.createElement('button');
  mas.type = 'button';
  mas.className = 'timeline__mas';
  // La lista y el botón comparten columna dentro de la rejilla de la sección
  const columna = document.createElement('div');
  columna.style.minWidth = '0';
  lista.replaceWith(columna);
  columna.append(lista, mas);
  mas.addEventListener('click', () => {
    completa = !completa;
    pintar('');
    if (!completa) $('#trayectoria').scrollIntoView();
  });

  const pintar = (tipo) => {
    // En "Todo" se ve lo más relevante; al filtrar por tipo, todo lo de ese tipo
    const resumida = !tipo && !completa;
    mas.hidden = Boolean(tipo) || !ocultas;
    mas.textContent = completa ? 'Ver menos' : `Ver trayectoria completa (${ocultas} más)`;
    mas.setAttribute('aria-expanded', String(completa));
    lista.innerHTML = entradas.filter((e) => (!tipo || e.tipo === tipo) && (!resumida || e.destacado)).map((e) => `
      <li class="entry${e.pendiente ? ' entry--pending' : ''}">
        <p class="entry__meta">${e.fecha ? `<b>${esc(e.fecha)}</b>` : ''}<span>${esc(TIPOS[e.tipo])}</span>${e.pendiente ? '<span class="tag tag--pending">Por completar</span>' : ''}</p>
        <h3>${esc(e.titulo)}</h3>
        ${e.entidad ? `<p class="entry__org">${esc(e.entidad)}</p>` : ''}
        ${e.descripcion ? `<p class="entry__text">${esc(e.descripcion)}</p>` : ''}
        ${e.puntos?.length ? `<details class="entry__funciones"${angosta.matches ? '' : ' open'}><summary>Ver funciones (${e.puntos.length})</summary><ul class="entry__points">${e.puntos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
        ${e.imagen ? `<figure class="entry__photo"><img src="${esc(e.imagen.src)}" alt="${esc(e.imagen.alt)}" width="${e.imagen.ancho}" height="${e.imagen.alto}" loading="lazy"><figcaption>${esc(e.imagen.pie)}</figcaption></figure>` : ''}
        ${e.items?.length ? `<ul class="entry__items">${e.items.map(itemHTML).join('')}</ul>` : ''}
        ${e.enlace ? `<p class="entry__text"><a href="${esc(e.enlace)}" target="_blank" rel="noopener noreferrer">Ver soporte</a></p>` : ''}
      </li>`).join('');
  };

  const presentes = Object.keys(TIPOS).filter((t) => entradas.some((e) => e.tipo === t));
  filtros.innerHTML = [['', 'Todo'], ...presentes.map((t) => [t, TIPOS[t]])]
    .map(([t, n], i) => `<button type="button" data-tipo="${t}" aria-pressed="${i === 0}">${n}</button>`).join('');
  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', filtros).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pintar(b.dataset.tipo);
  });
  pintar('');
}

// En celular, las filas de tarjetas se deslizan de lado: la guía dice en cuál vas
function guiaDeslizable(lista, guia, selector, texto) {
  const actualizar = () => {
    const tarjetas = $$(selector, lista);
    const total = tarjetas.length;
    const paso = total > 1 ? tarjetas[1].offsetLeft - tarjetas[0].offsetLeft : 0;
    const alFinal = lista.scrollLeft >= lista.scrollWidth - lista.clientWidth - 4 && lista.scrollLeft > 0;
    const n = alFinal ? total : Math.min(total, Math.round(lista.scrollLeft / (paso || 1)) + 1);
    const nuevo = total > 1 ? texto(n, total) : '';
    if (guia.textContent !== nuevo) guia.textContent = nuevo;
  };
  lista.addEventListener('scroll', actualizar, { passive: true });
  // Al filtrar o desplegar cambian las tarjetas: se vuelve a la primera
  new MutationObserver(() => { lista.scrollLeft = 0; actualizar(); }).observe(lista, { childList: true });
  actualizar();
}

function iniciarGuias() {
  const servicios = $('#lista-servicios');
  const guiaServicios = $('#guia-servicios');
  if (servicios && guiaServicios) guiaDeslizable(servicios, guiaServicios, '.service', (n, total) => `Servicio ${n} de ${total} · desliza para ver los demás`);

  const trayectoria = $('#linea-tiempo');
  if (!trayectoria || $('#trayectoria').hidden) return;
  const guia = document.createElement('p');
  guia.className = 'path__guia';
  guia.setAttribute('aria-hidden', 'true');
  trayectoria.before(guia);
  guiaDeslizable(trayectoria, guia, '.entry', (n, total) => `${n} de ${total} · desliza para ver más`);
}

// En celular cada grupo de habilidades se pliega; en pantallas anchas se ve todo como siempre
function iniciarPlegadoHabilidades() {
  const angosta = window.matchMedia('(max-width: 639px)');
  const grupos = $$('.skill-card').map((tarjeta, i) => {
    const titulo = $('h3', tarjeta);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'skill-card__toggle';
    boton.textContent = titulo.textContent;
    titulo.replaceChildren(boton);
    return { tarjeta, boton, abierta: i === 0 };
  });
  const pintar = () => grupos.forEach(({ tarjeta, boton, abierta }) => {
    boton.disabled = !angosta.matches;
    tarjeta.classList.toggle('is-plegada', !abierta);
    if (angosta.matches) boton.setAttribute('aria-expanded', String(abierta));
    else boton.removeAttribute('aria-expanded');
  });
  grupos.forEach((g) => g.boton.addEventListener('click', () => { g.abierta = !g.abierta; pintar(); }));
  angosta.addEventListener('change', pintar);
  pintar();
}

/* B8. HABILIDADES, ANIMACIONES E INICIO -------------------------------------------------- */
function iniciarHabilidades() {
  const grid = $('.skills__grid');
  const estado = $('#skills-estado');
  const botones = $$('[data-skill]', grid);
  const nombre = (b) => b.textContent.trim();
  const unir = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l[0]);

  // Las relaciones valen en ambos sentidos
  const relaciones = new Map(botones.map((b) => [b.dataset.skill, new Set()]));
  botones.forEach((b) => b.dataset.rel.split(' ').filter(Boolean).forEach((r) => {
    relaciones.get(b.dataset.skill).add(r);
    relaciones.get(r)?.add(b.dataset.skill);
  }));

  botones.forEach((b) => b.setAttribute('aria-pressed', 'false'));
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-skill]');
    if (!b) return;
    const activar = b.getAttribute('aria-pressed') !== 'true';
    const rel = relaciones.get(b.dataset.skill);
    grid.classList.toggle('has-selection', activar);
    botones.forEach((x) => {
      x.setAttribute('aria-pressed', String(activar && x === b));
      x.classList.toggle('is-related', activar && rel.has(x.dataset.skill));
    });
    estado.innerHTML = activar
      ? `<b>${esc(nombre(b))}</b> se relaciona con ${esc(unir(botones.filter((x) => rel.has(x.dataset.skill)).map(nombre)))}.`
      : '';
  });
}

function iniciarAnimaciones() {
  if (sinMovimiento.matches || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      en.target.classList.add('is-revealed');
      en.target.classList.remove('to-reveal');
      // Al terminar, cada elemento recupera sus propias transiciones
      setTimeout(() => en.target.classList.remove('is-revealed'), 900);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  $$('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('to-reveal');
    obs.observe(el);
  });
}

/* B8b. INDICADORES DE COLOMBIA ------------------------------------------------------------ */
const TRM_URL = 'https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=30';

async function cargarTRM() {
  const estado = $('#trm-estado');
  const pesos = (v) => v.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fecha = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  try {
    const respuesta = await fetch(TRM_URL, { signal: AbortSignal.timeout(10000) });
    if (!respuesta.ok) throw new Error('TRM no disponible');
    const filas = (await respuesta.json()).map((f) => ({ valor: Number(f.valor), desde: f.vigenciadesde.slice(0, 10), hasta: f.vigenciahasta.slice(0, 10) })).filter((f) => f.valor > 0);
    // Fecha de hoy en Colombia: la fuente puede traer ya la TRM de mañana
    const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
    const i = Math.max(0, filas.findIndex((f) => f.desde <= hoy));
    const actual = filas[i];
    const previo = filas[i + 1];
    if (!actual || !previo) throw new Error('TRM incompleta');

    const alDia = actual.hasta >= hoy;
    estado.textContent = alDia ? 'En vivo' : 'Último dato disponible';
    estado.classList.toggle('is-vivo', alDia);
    $('#trm-valor').textContent = `$ ${pesos(actual.valor)}`;
    const dif = actual.valor - previo.valor;
    const cambio = $('#trm-cambio');
    cambio.textContent = `${dif >= 0 ? '▲' : '▼'} ${pesos(Math.abs(dif))} (${pesos(Math.abs(dif / previo.valor) * 100)} %) frente al registro anterior`;
    cambio.className = `macro__cambio ${dif >= 0 ? 'sube' : 'baja'}`;
    $('#trm-vigencia').textContent = actual.desde === actual.hasta ? `Vigente el ${fecha(actual.desde)}.` : `Vigente del ${fecha(actual.desde)} al ${fecha(actual.hasta)}.`;

    const serie = filas.slice(i).reverse();
    const valores = serie.map((f) => f.valor);
    const min = Math.min(...valores);
    const max = Math.max(...valores);
    const linea = valores.map((v, k) => `${k ? 'L' : 'M'}${((k / (valores.length - 1)) * 300).toFixed(1)} ${(74 - ((v - min) / (max - min || 1)) * 68).toFixed(1)}`).join('');
    const svg = $('#trm-linea');
    svg.innerHTML = `<path class="area" d="${linea}L300 80L0 80Z"/><path class="linea" d="${linea}"/>`;
    const rango = `Últimos ${valores.length} registros: mínimo $ ${pesos(min)}, máximo $ ${pesos(max)}`;
    svg.setAttribute('aria-label', `Evolución de la TRM. ${rango}.`);

    // La misma TRM en la cinta
    $$('.cinta-trm').forEach((el) => { el.textContent = `$ ${pesos(actual.valor)}`; });
    $$('.cinta-trm-mov').forEach((el) => {
      el.textContent = `${dif >= 0 ? '▲' : '▼'} ${pesos(Math.abs(dif / previo.valor) * 100)} %${alDia ? '' : ' (último dato)'}`;
      el.className = `cinta-trm-mov ${dif >= 0 ? 'is-alta' : 'is-baja'}`;
    });
    $('#trm-rango').textContent = rango;
  } catch {
    estado.textContent = 'No disponible';
    $$('.ticker__trm').forEach((el) => el.remove()); // La cinta no muestra una TRM que no se pudo consultar
    $('#trm-vigencia').textContent = 'No se pudo consultar la TRM en este momento. Fuente:';
  }
}

function iniciarIndicadores() {
  const lista = $('#lista-indicadores');
  if (!lista) return;
  lista.innerHTML = INDICADORES.map((d) => ({ ...d, mov: movimiento(d) })).map((d) => `<li data-reveal class="${d.mov.clase}">
      <h3>${esc(d.nombre)}</h3>
      <p class="macro__cifra">${esc(d.valor)}</p>
      <p class="macro__mov">${esc(d.mov.texto)}</p>
      <p class="macro__periodo">${esc(d.periodo)}</p>
      <p class="macro__detalle">${esc(d.detalle)}</p>
      <a href="${esc(d.enlace)}" target="_blank" rel="noopener">Fuente: ${esc(d.fuente)}</a>
    </li>`).join('');
  $('#macro-revisado').textContent = REVISADO;
  cargarTRM();
}

// La línea de la TRM se descubre al ritmo del scroll, como el resto del sitio
function iniciarLineaTRM() {
  const svg = $('#trm-linea');
  if (!svg || sinMovimiento.matches) return;
  const mover = seguidorSuave((k) => svg.style.setProperty('--k', k.toFixed(3)), 0.8, 4);
  svg.style.setProperty('--k', 0);
  alScroll(() => {
    // Son datos reales: queda completa apenas el gráfico se ve entero
    const r = svg.getBoundingClientRect();
    mover(limitar((window.innerHeight - r.top) / (r.height || 1)));
  });
}

/* B9. DINAMISMO LIGADO AL SCROLL ---------------------------------------------------------
   Tres efectos sin librerías. Con "reducir movimiento" todo queda en su estado final. */
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Un solo listener de scroll, con requestAnimationFrame, para todos los efectos
const alScroll = (() => {
  const tareas = [];
  let pendiente = false;
  const correr = () => { pendiente = false; tareas.forEach((t) => t()); };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(correr); } };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  return (fn) => { tareas.push(fn); pedir(); };
})();

// Portada 3D: espiral de tarjetas de servicios que gira sola y con el scroll,
// más tres frases que rotan en el centro. Los mini-gráficos son ilustrativos.
const MINI = {
  margenes: '<line class="mg-eje" x1="0" y1="70" x2="200" y2="70"/><polyline class="mg-l1" points="4,52 44,46 84,48 124,34 164,26 196,18"/><polyline class="mg-l2" points="4,62 44,58 84,60 124,52 164,46 196,40"/>',
  financiacion: '<line class="mg-eje" x1="0" y1="70" x2="200" y2="70"/><rect class="mg-b1" x="14" y="26" width="30" height="44"/><rect class="mg-b3" x="62" y="36" width="30" height="34"/><rect class="mg-b1" x="110" y="14" width="30" height="56"/><rect class="mg-b1" x="158" y="6" width="30" height="64"/>',
  presupuesto: '<line class="mg-eje" x1="0" y1="70" x2="200" y2="70"/><rect class="mg-b2" x="6" y="22" width="14" height="48"/><rect class="mg-b1" x="22" y="28" width="14" height="42"/><rect class="mg-b2" x="56" y="16" width="14" height="54"/><rect class="mg-b1" x="72" y="20" width="14" height="50"/><rect class="mg-b2" x="106" y="26" width="14" height="44"/><rect class="mg-b3" x="122" y="44" width="14" height="26"/><rect class="mg-b2" x="156" y="12" width="14" height="58"/><rect class="mg-b1" x="172" y="18" width="14" height="52"/>',
  sensibilidad: '<line class="mg-eje" x1="100" y1="0" x2="100" y2="72"/><rect class="mg-b3" x="40" y="4" width="60" height="12"/><rect class="mg-b1" x="100" y="4" width="64" height="12"/><rect class="mg-b3" x="58" y="22" width="42" height="12"/><rect class="mg-b1" x="100" y="22" width="46" height="12"/><rect class="mg-b3" x="74" y="40" width="26" height="12"/><rect class="mg-b1" x="100" y="40" width="30" height="12"/><rect class="mg-b3" x="88" y="58" width="12" height="12"/><rect class="mg-b1" x="100" y="58" width="14" height="12"/>',
  regresion: '<line class="mg-eje" x1="0" y1="70" x2="200" y2="70"/><circle class="mg-p" cx="14" cy="60" r="3"/><circle class="mg-p" cx="32" cy="54" r="3"/><circle class="mg-p" cx="48" cy="58" r="3"/><circle class="mg-p" cx="66" cy="44" r="3"/><circle class="mg-p" cx="84" cy="46" r="3"/><circle class="mg-p" cx="100" cy="36" r="3"/><circle class="mg-p" cx="122" cy="34" r="3"/><circle class="mg-p" cx="140" cy="24" r="3"/><circle class="mg-p" cx="160" cy="26" r="3"/><circle class="mg-p" cx="184" cy="14" r="3"/><line class="mg-l1" x1="6" y1="62" x2="194" y2="14"/>',
  portafolio: '<line class="mg-eje" x1="0" y1="70" x2="200" y2="70"/><path class="mg-l1" d="M14 64 C 30 30, 70 14, 196 6"/><circle class="mg-p" cx="40" cy="54" r="3"/><circle class="mg-p" cx="70" cy="44" r="3"/><circle class="mg-p" cx="96" cy="40" r="3"/><circle class="mg-p" cx="120" cy="30" r="3"/><circle class="mg-p" cx="150" cy="34" r="3"/><circle class="mg-p" cx="176" cy="22" r="3"/>'
};

function iniciarPortada() {
  const hero = $('#inicio');
  const anillo = $('#anillo');
  if (!hero || !anillo) return;
  const movil = window.matchMedia('(max-width: 700px)');
  const VUELTAS = 3;

  // Cada vuelta empieza un servicio más adelante: las tarjetas que quedan una sobre otra son distintas
  const total = SERVICIOS.length;
  const POR_VUELTA = 6;
  const tarjetas = Array.from({ length: POR_VUELTA * VUELTAS }, (_, i) => {
    const n = ((i % POR_VUELTA) + Math.floor(i / POR_VUELTA)) % total;
    const s = SERVICIOS[n];
    const el = document.createElement('div');
    el.className = 'giro';
    el.innerHTML = `<span class="giro__num">SERVICIO ${String(n + 1).padStart(2, '0')}</span>
      <p class="giro__titulo">${esc(s.nombre)}</p><svg viewBox="0 0 200 72" preserveAspectRatio="none">${MINI[s.grafico] || ''}</svg>
      <p class="giro__pie">Ejemplo · datos simulados</p>`;
    anillo.append(el);
    return el;
  });
  const N = tarjetas.length;

  let giroAuto = 0;
  let giroScroll = 0; // Se acerca poco a poco al valor del scroll, para que el giro sea suave
  let ultimo = performance.now();
  let visible = true;
  let corriendo = false;

  const pintar = (ahora = performance.now()) => {
    const dt = Math.min(64, ahora - ultimo);
    ultimo = ahora;
    const quieto = sinMovimiento.matches;
    if (!quieto) giroAuto += dt * 0.006; // ~6° por segundo
    // El scroll aporta ~0,055° por píxel (antes 0,18°), con suavizado de ~0,3 s
    const metaScroll = quieto ? 0 : window.scrollY * 0.055;
    giroScroll += (metaScroll - giroScroll) * (dt ? 1 - Math.exp(-dt / 300) : 0);
    const radio = movil.matches ? Math.min(window.innerWidth * 0.62, 260) : Math.min(window.innerWidth * 0.36, 560);
    const paso = (Math.max(hero.offsetHeight, 640) * 1.15) / N; // La espiral ocupa algo más que la portada

    tarjetas.forEach((el, i) => {
      const a = (i * ((360 * VUELTAS) / N) + giroAuto + giroScroll) * (Math.PI / 180);
      const x = Math.sin(a) * radio;
      const z = Math.cos(a) * radio;
      const y = (i - (N - 1) / 2) * paso;
      const cerca = (z / radio + 1) / 2; // 0 atrás, 1 adelante
      // Las de atrás giran media vuelta para mirar al frente (el cambio ocurre de canto)
      const giro = ((z >= 0 ? a : a + Math.PI) * 180) / Math.PI;
      // Las de adelante se desvanecen al cruzar el centro, para no tapar el texto
      const lado = Math.min(1, Math.abs(x) / (radio * 0.6));
      const opacidad = (0.1 + cerca * 0.9) * (z > 0 ? 0.15 + 0.85 * lado : 1);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${giro.toFixed(1)}deg)`;
      el.style.opacity = opacidad.toFixed(2);
      el.style.zIndex = Math.round(cerca * 100);
    });
  };

  const bucle = (t) => {
    if (!visible || document.hidden || sinMovimiento.matches) { corriendo = false; return; }
    pintar(t);
    requestAnimationFrame(bucle);
  };
  const arrancar = () => {
    if (corriendo || !visible || sinMovimiento.matches) return;
    corriendo = true;
    ultimo = performance.now();
    requestAnimationFrame(bucle);
  };

  // Solo se anima mientras la portada está en pantalla
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; arrancar(); }).observe(hero);
  document.addEventListener('visibilitychange', arrancar);
  window.addEventListener('resize', () => pintar());
  pintar();
  arrancar();

  // Frases que rotan en el centro
  const frases = $$('#frase span');
  let actual = 0;
  if (sinMovimiento.matches || frases.length < 2) return;
  setInterval(() => {
    if (document.hidden || !visible) return;
    const sale = frases[actual];
    actual = (actual + 1) % frases.length;
    sale.classList.replace('is-activa', 'is-sale');
    frases[actual].classList.remove('is-sale');
    frases[actual].classList.add('is-activa');
  }, 2800);
}

// A. "Sobre mí": las palabras se encienden a medida que el texto sube por la pantalla
function iniciarLectura() {
  const bloque = $('#sobre-mi .prose');
  if (!bloque || sinMovimiento.matches) return;
  $$('p:not(.about__name)', bloque).forEach((p) => {
    p.innerHTML = p.textContent.split(/(\s+)/)
      .map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="palabra">${esc(w)}</span>`)).join('');
  });
  const palabras = $$('.palabra', bloque);
  bloque.classList.add('is-lectura');
  let encendidas = -1;

  alScroll(() => {
    const r = bloque.getBoundingClientRect();
    const vh = window.innerHeight;
    // Empieza cuando el bloque entra al 85 % de la pantalla y termina cuando su final llega al 60 %
    const avance = limitar((vh * 0.85 - r.top) / (r.height + vh * 0.25));
    const n = Math.round(avance * palabras.length);
    if (n === encendidas) return;
    encendidas = n;
    palabras.forEach((w, i) => w.classList.toggle('is-on', i < n));
  });
}

// A2. "Sobre mí": la foto se endereza en 3D y las palabras clave del título se subrayan con el scroll
function iniciarSobreMi() {
  const titulo = $('#t-sobre-mi');
  if (!titulo || sinMovimiento.matches) return;
  const claves = $$('.clave', titulo);
  const foto = $('#foto');
  const INCLINA = 3; // grados como máximo con el mouse
  let p = 0;
  let mx = 0;
  let my = 0;

  const subrayar = seguidorSuave((k) => {
    claves.forEach((c, i) => c.style.setProperty('--k', limitar(k * claves.length - i).toFixed(3))); // Una tras otra
  }, 0.8, 4);
  claves.forEach((c) => c.style.setProperty('--k', 0));

  const colocar = () => {
    const falta = 1 - p;
    foto.style.setProperty('--marco', p.toFixed(3));
    foto.style.transform = falta < 0.001 && !mx && !my ? ''
      : `perspective(1100px) translateY(${(falta * 56).toFixed(1)}px) rotateX(${(falta * 6 - my * INCLINA * 2).toFixed(2)}deg) rotateY(${(mx * INCLINA * 2 - falta * 16).toFixed(2)}deg)`;
  };
  const conFoto = foto && !foto.hidden;
  const enderezar = seguidorSuave((v) => { p = v; colocar(); }, 1, 4);
  if (conFoto) {
    colocar();
    foto.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = foto.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      colocar();
    });
    foto.addEventListener('pointerleave', () => { mx = 0; my = 0; colocar(); });
  }

  alScroll(() => {
    const vh = window.innerHeight;
    subrayar(limitar((vh * 0.85 - titulo.getBoundingClientRect().top) / (vh * 0.45)));
    if (!conFoto) return;
    const caja = foto.parentElement;
    // Posición sin contar la propia animación (offsetTop ignora transformaciones)
    const arriba = caja.getBoundingClientRect().top + foto.offsetTop - (foto.offsetParent === caja ? 0 : caja.offsetTop);
    enderezar(limitar((vh * 0.95 - arriba) / (vh * 0.45)));
  });
}

// B. Proyectos al ritmo del scroll (mismo sistema que "Mis servicios"): la tarjeta se endereza en 3D,
// las barras crecen y los porcentajes cuentan. Las cifras quedan completas apenas el bloque se ve entero.
function iniciarProyectosVivos() {
  if (sinMovimiento.matches) return;
  const INCLINA = 2; // La tarjeta es ancha: con el mouse basta una inclinación mínima
  const formato = (v) => v.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
  let ultimoScroll = 0;
  window.addEventListener('scroll', () => { ultimoScroll = performance.now(); }, { passive: true });

  const tarjetas = $$('#proyectos .project').map((el) => {
    const barras = $('.ficha__barras', el);
    const filas = (barras ? $$('dd', barras) : []).map((dd) => {
      const cifra = $('b', dd);
      const barra = $('.ficha__pista span', dd);
      barra.style.animation = 'none';
      return { barra, cifra, texto: cifra.textContent, valor: parseFloat(cifra.textContent.replace(',', '.')) };
    });
    const t = { el, barras, p: 0, avance: 0, mx: 0, my: 0, repitiendo: false };

    const colocar = () => {
      const falta = 1 - t.p;
      const conMouse = t.mx !== 0 || t.my !== 0;
      el.style.transform = falta < 0.001 && !conMouse ? ''
        : `perspective(1400px) translateY(${(falta * 48 - (conMouse ? 4 : 0)).toFixed(1)}px) rotateX(${(falta * 8 - t.my * INCLINA * 2).toFixed(2)}deg) rotateY(${(t.mx * INCLINA * 2).toFixed(2)}deg)`;
    };
    const llenar = (k) => filas.forEach((f, i) => {
      const propio = limitar(k * (1 + 0.2 * (filas.length - 1)) - i * 0.2); // Una barra tras otra; todas completas en k = 1
      f.barra.style.transform = `scaleX(${propio.toFixed(3)})`;
      f.cifra.textContent = propio >= 1 ? f.texto : formato(f.valor * propio);
    });
    t.mover = seguidorSuave((p) => { t.p = p; colocar(); }, 1.1, 5);
    t.contar = seguidorSuave((k) => { t.avance = k; if (!t.repitiendo) llenar(k); }, 0.8, 4);
    colocar();
    llenar(0);

    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !filas.length || t.repitiendo || t.avance < 1 || performance.now() - ultimoScroll < 300) return;
      t.repitiendo = true;
      const inicio = performance.now();
      const paso = (ahora) => {
        const k = limitar((ahora - inicio) / 1100);
        llenar(1 - (1 - k) ** 3);
        if (k < 1) requestAnimationFrame(paso);
        else { t.repitiendo = false; llenar(t.avance); }
      };
      requestAnimationFrame(paso);
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      t.mx = (e.clientX - r.left) / r.width - 0.5;
      t.my = (e.clientY - r.top) / r.height - 0.5;
      colocar();
    });
    el.addEventListener('pointerleave', () => { t.mx = 0; t.my = 0; colocar(); });
    return t;
  });

  alScroll(() => {
    const vh = window.innerHeight;
    tarjetas.forEach((t) => {
      const caja = t.el.parentElement;
      // Posición sin contar la propia animación (offsetTop ignora transformaciones)
      const arriba = caja.getBoundingClientRect().top + t.el.offsetTop - (t.el.offsetParent === caja ? 0 : caja.offsetTop);
      t.mover(limitar((vh * 0.95 - arriba) / (vh * 0.35)));
      if (!t.barras) return;
      const bloque = arriba + t.barras.getBoundingClientRect().top - t.el.getBoundingClientRect().top;
      t.contar(limitar((vh * 0.98 - bloque) / (vh * 0.28)));
    });
  });
}

// C. Trayectoria: una línea tipo cotización se dibuja con el scroll y enciende cada hito
function iniciarLineaTrayectoria() {
  const lista = $('#linea-tiempo');
  if (!lista || $('#trayectoria').hidden) return;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  const trazo = document.createElementNS(NS, 'path');
  svg.classList.add('timeline__linea');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(trazo);
  let puntos = [];   // [x, y, largo acumulado]
  let hitos = [];    // [entrada, y del punto]
  let total = 0;

  const construir = () => {
    if (!lista.contains(svg)) lista.prepend(svg);
    const entradas = $$('.entry', lista);
    if (!entradas.length) return;
    const alto = lista.offsetHeight;
    svg.setAttribute('viewBox', `0 0 22 ${alto}`);
    svg.style.height = `${alto}px`;
    hitos = entradas.map((e) => [e, e.offsetTop + 13]);

    // Zigzag determinista alrededor del eje, que pasa exacto por cada hito
    puntos = [[11, 0]];
    let semilla = 7;
    const azar = () => { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
    hitos.forEach(([, y]) => {
      const desde = puntos.at(-1)[1];
      const tramos = Math.max(1, Math.round((y - desde) / 22));
      for (let s = 1; s < tramos; s++) puntos.push([11 + (azar() - 0.5) * 12, desde + ((y - desde) * s) / tramos]);
      puntos.push([11, y]);
    });
    total = 0;
    puntos = puntos.map(([x, y], i) => {
      if (i) { const [px, py] = puntos[i - 1]; total += Math.hypot(x - px, y - py); }
      return [x, y, total];
    });
    trazo.setAttribute('d', puntos.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''));
    trazo.style.strokeDasharray = `${total}`;
    actualizar();
  };

  const actualizar = () => {
    if (!puntos.length) return;
    let y = puntos.at(-1)[1];
    if (!sinMovimiento.matches) {
      // La punta de la línea va a la altura del 60 % de la pantalla
      y = limitar(window.innerHeight * 0.6 - lista.getBoundingClientRect().top, 0, y);
    }
    const i = puntos.findIndex((p) => p[1] >= y);
    let largo = total;
    if (i > 0) {
      const [, y0, l0] = puntos[i - 1];
      const [, y1, l1] = puntos[i];
      largo = l0 + (l1 - l0) * ((y - y0) / (y1 - y0 || 1));
    } else if (i === 0) largo = 0;
    trazo.style.strokeDashoffset = `${total - largo}`;
    hitos.forEach(([e, hy]) => e.classList.toggle('is-alcanzado', y >= hy - 1));
  };

  // Se reconstruye al filtrar, al cargar imágenes o al cambiar el ancho
  new ResizeObserver(construir).observe(lista);
  new MutationObserver(() => { if (!lista.contains(svg)) construir(); }).observe(lista, { childList: true });
  construir();
  alScroll(() => actualizar());
}

// D. "Del dato a la decisión": la línea se llena de turquesa con el scroll y enciende cada paso
function iniciarMetodo() {
  const lista = $('.method ol');
  const pasos = lista ? $$('li', lista) : [];
  if (pasos.length < 2) return;
  const pintar = crearGraficoMetodo(lista, $$('strong', lista).map((e) => e.textContent));

  if (sinMovimiento.matches) { pintar(1); return; }
  const bloque = lista.closest('.method');

  const mover = seguidorSuave(pintar, 0.5, 3); // llenar todo el recorrido tarda al menos 2 s
  alScroll(() => {
    const r = bloque.getBoundingClientRect();
    const vh = window.innerHeight;
    // Arranca cuando el bloque entra al 85 % de la pantalla y se completa cerca del borde superior
    mover(limitar((vh * 0.85 - r.top) / (vh * 0.9)));
  });
}

// Gráfico decorativo tipo cotización con tendencia alcista: la línea se dibuja con el scroll y
// cada paso es un nodo sobre la curva. No representa datos reales (solo se ve en pantallas anchas).
function crearGraficoMetodo(lista, nombres) {
  const nPasos = nombres.length;
  const AN = 1000;
  const AL = 220;
  const nodosY = [176, 126, 80, 38];
  const ancla = [...nodosY.slice(0, nPasos).map((y, i) => [(AN / 4) * i, y]), [AN, 12]];

  // Línea tipo mercado: sube en conjunto, con retrocesos pequeños y pasa exacto por cada nodo
  let semilla = 11;
  const azar = () => { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
  const pts = [ancla[0]];
  ancla.slice(1).forEach(([x, y]) => {
    const [x0, y0] = pts.at(-1);
    const n = Math.max(1, Math.round((x - x0) / 36));
    for (let s = 1; s < n; s++) {
      const t = s / n;
      pts.push([x0 + (x - x0) * t, limitar(y0 + (y - y0) * t + (azar() - 0.5) * 30, 8, AL - 8)]);
    }
    pts.push([x, y]);
  });
  const yEn = (x) => {
    const i = Math.max(1, pts.findIndex((p) => p[0] >= x));
    const [xa, ya] = pts[i - 1];
    const [xb, yb] = pts[i];
    return ya + (yb - ya) * ((x - xa) / (xb - xa || 1));
  };
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

  const caja = document.createElement('div');
  caja.className = 'method__chart';
  caja.setAttribute('aria-hidden', 'true');
  caja.innerHTML = `<svg viewBox="0 0 ${AN} ${AL}" preserveAspectRatio="none">
    <defs>
      <linearGradient id="mc-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14B8A6" stop-opacity=".34"/><stop offset="1" stop-color="#14B8A6" stop-opacity="0"/></linearGradient>
      <clipPath id="mc-clip" clipPathUnits="userSpaceOnUse"><rect x="0" y="0" width="0" height="${AL}"/></clipPath>
    </defs>
    <g class="mc-rejilla"><line x1="0" x2="${AN}" y1="55" y2="55"/><line x1="0" x2="${AN}" y1="110" y2="110"/><line x1="0" x2="${AN}" y1="165" y2="165"/></g>
    <path class="mc-fantasma" d="${d}"/>
    <g clip-path="url(#mc-clip)"><path class="mc-area" d="${d}L${AN} ${AL}L0 ${AL}Z"/><path class="mc-linea" d="${d}"/></g>
  </svg>
  <span class="mc-precio"></span><span class="mc-cabeza"></span>
  ${nodosY.slice(0, nPasos).map((y, i) => `<span class="mc-nodo" style="left:${(100 / 4) * i}%;--y:${((y / AL) * 100).toFixed(2)}%"><b>${esc(nombres[i])}</b></span>`).join('')}`;
  lista.before(caja);

  const clip = $('#mc-clip rect', caja);
  const cabeza = $('.mc-cabeza', caja);
  const precio = $('.mc-precio', caja);
  const nodos = $$('.mc-nodo', caja);
  let previo = -1;

  return (avance) => {
    const x = Math.round(avance * AN * 2) / 2;
    if (x === previo) return;
    previo = x;
    clip.setAttribute('width', x);
    const arriba = `${((yEn(x) / AL) * 100).toFixed(2)}%`;
    cabeza.style.left = precio.style.left = `${x / 10}%`;
    cabeza.style.top = precio.style.top = arriba;
    cabeza.classList.toggle('is-on', avance > 0);
    precio.classList.toggle('is-on', avance > 0 && avance < 1);
    nodos.forEach((n, i) => n.classList.toggle('is-on', avance > 0 && x >= (AN / 4) * i));
  };
}

aplicarDatos();
iniciarWhatsApp();
iniciarTicker();
iniciarPortada();
iniciarProyectos();
iniciarIndicadores();
iniciarTrayectoria();
iniciarNavegacion();
iniciarHabilidades();
iniciarPlegadoHabilidades();
iniciarGuias();
iniciarAnimaciones();
iniciarLectura();
iniciarSobreMi();
iniciarProyectosVivos();
iniciarLineaTrayectoria();
iniciarMetodo();
iniciarLineaTRM();
