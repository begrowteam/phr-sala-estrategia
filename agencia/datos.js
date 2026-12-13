/* Sala de estrategia · Piensa y Hazte Rápido (PHR) · datos editables
   Hecha con el método BEmarca. Todo sale de lo que ya existe (app, precios publicados, propuesta de tarifas de agosto 2026).
   Lo que no está confirmado queda en la lista "Por confirmar". Sin promesas clínicas. */
const IMG = "../img/phr_";
const PAISES = "Colombia (otros países por confirmar)";
const WA = "573013070257";

const OFERTAS = [
  { id: "prueba", nombre: "Prueba gratis", tipo: "Entrada", precio: "$0", precioNota: "30 créditos de regalo al registrarte",
    frase: "Entra, entrena unos minutos y mira cómo se siente.", foto: "prueba",
    que: "Quien se registra en la app recibe 30 créditos de regalo para probar los ejercicios. Es la puerta de todo: sin cobro y sin explicaciones largas.",
    lenguaje: "No te pido que me creas. Entra, haz un ejercicio y míralo tú.",
    incluye: ["30 créditos de regalo", "Ejercicios de entrenamiento mental con modo niños y modo adultos", "Neuro, la mascota que acompaña cada ejercicio"],
    regalos: ["Un primer ejercicio guiado dentro de la app"],
    porque: ["Quita el riesgo: probar no cuesta", "Quien practica una vez vuelve con más facilidad", "Cada registro queda como contacto para el siguiente paso"], sube: "Créditos o pago directo",
    cl: { promesa: "Ver cómo es entrenar la mente.", de: "Curiosa, sin saber por dónde empezar", a: "Alguien que ya practicó una vez", quien: "Adulto o madre/padre que vio un video, siente que le cuesta concentrarse o que su hijo se dispersa, y no quiere pagar algo que no ha probado.", dolor: "No sabe si esto sirve para él o si será otra aplicación que abandona a los tres días.", aspira: "Encontrar algo corto, claro y que sí pueda sostener.",
      si: ["Quieres probar antes de pagar", "Tienes 10 minutos libres hoy", "Buscas un ejercicio, no una clase larga"], no: ["Buscas un diagnóstico o un tratamiento", "Quieres resultados sin practicar"],
      excusas: [["No tengo tiempo", "Cada ejercicio es corto. Se hace en un descanso."], ["Seguro es como otra app más", "Pruébala gratis y decide tú. No hay nada que perder."]],
      creencias: [["Esto no es para mí", "Hay ejercicios por nivel, para adultos y para niños."], ["Necesito mucho tiempo", "Practicar poco cada día vale más que mucho un solo día."]],
      nota: "Propuesta de la agencia. Por confirmar con Deibys y Myriam." } },
  { id: "creditos", nombre: "Paquetes de créditos", tipo: "Paso 2 · Sin compromiso", precio: "$24.900", precioNota: "desde · Prueba 7 días · pago único",
    frase: "Entrena a tu ritmo, sin atarte a un plan.", foto: "creditos",
    que: "Se compran créditos y se gastan en los ejercicios. Hay tres paquetes: Prueba 7 días (70 créditos, $24.900), Mes completo (300 créditos, $69.900) y Familia (900 créditos, $159.900).",
    lenguaje: "Paga solo lo que vas a usar. Si lo usas todos los días, hay un paquete para eso.",
    incluye: ["Prueba 7 días: 70 créditos · $24.900", "Mes completo: 300 créditos · $69.900", "Familia: 900 créditos · $159.900", "Pago con Mercado Pago"],
    regalos: ["Bonus Biohacking incluido"],
    porque: ["Quien probó gratis ya sabe qué compra", "El paquete Familia sirve para varios hijos o varios adultos de una casa", "Pago único: no hay cobro que se renueve solo (por confirmar)"], sube: "Pago directo o acompañamiento con Myriam",
    cl: { promesa: "Entrenar sin compromiso largo.", de: "Probó y le gustó", a: "Entrena varias veces por semana", quien: "Persona o familia que ya usó los créditos de regalo y quiere seguir, pero no quiere un plan mensual.", dolor: "Teme pagar por algo y no usarlo, o que se le acaben los créditos justo cuando agarra ritmo.", aspira: "Una rutina corta que no dependa de la fuerza de voluntad.",
      si: ["Ya probaste y quieres seguir", "Prefieres pagar por uso", "Quieres que toda la familia use la misma cuenta"], no: ["Necesitas que alguien te guíe en vivo"],
      excusas: [["Lo pienso", "La Prueba 7 días cuesta menos que una salida a comer."], ["¿Y si no lo uso?", "Empieza por el paquete chico."]],
      creencias: [["Pagar es compromiso", "El paquete es de pago único."], ["Es solo para niños", "Hay modo adultos."]],
      nota: "Los precios son los publicados en la app. Por confirmar si cambian." } },
  { id: "directo", nombre: "Pago directo", tipo: "Paso 2 · Acceso por tiempo", precio: "$49.900", precioNota: "1 mes · 3 meses $133.900",
    frase: "Todo el mes de entrenamiento, sin contar créditos.", foto: "directo",
    que: "Acceso por tiempo en lugar de créditos: 1 mes por $49.900 o 3 meses por $133.900.",
    lenguaje: "Olvídate de contar créditos. Entra y entrena.",
    incluye: ["1 mes: $49.900", "3 meses: $133.900", "Acceso a los ejercicios de la app", "Modo niños y modo adultos"],
    regalos: ["Bonus Biohacking incluido"],
    porque: ["Quien ya entrena seguido se ahorra con el plan de 3 meses", "Simplifica la decisión: un precio, un tiempo", "Prepara el paso a acompañamiento con Myriam"], sube: "Acompañamiento con Myriam",
    cl: { promesa: "Hacer del entrenamiento un hábito.", de: "Entrena cuando se acuerda", a: "Entrena todos los días", quien: "Adulto o familia que ya sabe que le gusta y quiere constancia.", dolor: "Empieza con ganas y se le olvida a las dos semanas.", aspira: "Que practicar sea tan normal como cepillarse los dientes.",
      si: ["Ya usaste la prueba", "Quieres practicar a diario", "Prefieres un precio fijo"], no: ["Solo quieres probar una vez"],
      excusas: [["Es mucho", "Son menos de $1.700 al día con el mes."], ["¿Y si no sirve?", "Por eso hay prueba gratis primero."]],
      creencias: [["Con un mes basta", "La constancia se ve en meses, no en días."], ["Lo hago solo", "Con guía profesional es más fácil sostenerlo."]],
      nota: "$49.900 / 30 días ≈ $1.663 al día. Cálculo de la agencia." } },
  { id: "myriam", ganador: true, nombre: "Acompañamiento con Myriam", tipo: "Servicio profesional", precio: "$120.000", precioNota: "evaluación funcional · hora guiada $80.000",
    frase: "Una profesional guía tu proceso, hora por hora.", foto: "myriam",
    que: "Myriam Beltrán, especialista, hace una evaluación funcional cognitiva (90 minutos, pago único) y luego acompaña el entrenamiento en sesiones virtuales de 60 minutos. Es una valoración de desempeño y línea base: no es diagnóstico clínico.",
    lenguaje: "La app te da los ejercicios. Myriam te dice cuáles, cuánto y cuándo.",
    incluye: ["Evaluación funcional cognitiva: $120.000", "Plan Inicio: 4 sesiones al mes · $320.000", "Plan Progreso: 8 sesiones · $608.000", "Plan Intensivo: 12 sesiones · $864.000", "Práctica autónoma sugerida de 15 a 20 minutos al día"],
    regalos: ["Los ejercicios de la app para practicar entre sesiones"],
    porque: ["Es lo que hace diferente a PHR de una app suelta", "Se cobra por mes, no por paquete de 80 horas: la decisión es más chica", "La evaluación filtra a quien sí va a comprometerse"], sube: "Entrenamiento grupal o reevaluación trimestral",
    cl: { promesa: "Que alguien capacitado te guíe.", de: "Practica solo y sin saber si avanza", a: "Entrena con un plan y mide su avance", quien: "Adulto o madre/padre que ya probó la app y quiere un proceso con acompañamiento profesional. Decide en pareja o en familia.", dolor: "No sabe por dónde empezar ni si lo que hace es lo que necesita. Le preocupa gastar sin ver avance.", aspira: "Un plan claro, con metas a 30, 60 y 90 días.",
      si: ["Quieres una evaluación antes de empezar", "Aceptas practicar 15 a 20 minutos al día", "Prefieres guía en vivo"], no: ["Buscas diagnóstico clínico", "No quieres la evaluación previa"],
      excusas: [["Es caro", "Se empieza con evaluación y primer mes: $440.000. No con un paquete de millones."], ["Yo lo hago solo", "Practicar sin guía suele durar poco; la guía sostiene el hábito."]],
      creencias: [["Esto es unos ejercicios de internet", "La evaluación y el plan lo define una especialista."], ["Es todo o nada", "Hay tres planes y también formato grupal."]],
      nota: "Tarifas de la propuesta de agosto 2026. Por confirmar si Myriam las aprobó todas." } },
  { id: "profesional", nombre: "Plan Profesional", tipo: "Para quien acompaña a otros", precio: "$119.000", precioNota: "se contrata por WhatsApp · por confirmar qué incluye",
    frase: "Lleva el entrenamiento a las personas que acompañas.", foto: "profesional",
    que: "Plan pensado para tutoras, terapeutas y docentes que quieren usar PHR con sus estudiantes o consultantes. Incluye el vínculo por código y el panel de seguimiento.",
    lenguaje: "Tú sabes acompañar. PHR pone los ejercicios y te muestra cómo va cada persona.",
    incluye: ["Código para vincular a tus estudiantes", "Panel para ver su avance", "Peticiones y seguimiento desde el panel", "Soporte por WhatsApp"],
    regalos: ["Acceso de prueba para conocer el panel (por confirmar)"],
    porque: ["Cada profesional trae a sus propias personas", "Aumenta el uso de la app sin anunciarle a cada una", "Abre la puerta a colegios"], sube: "Colegios",
    cl: { promesa: "Acompañar con herramientas ya armadas.", de: "Arma sus propios ejercicios", a: "Sigue el avance en un solo panel", quien: "Tutora, psicopedagoga, terapeuta o docente que ya trabaja con atención, memoria o hábitos de estudio.", dolor: "Le falta tiempo para preparar material y no tiene cómo ver si el estudiante practicó.", aspira: "Un panel donde ver quién practicó y cómo va.",
      si: ["Acompañas a varias personas", "Quieres seguimiento sin hojas sueltas"], no: ["Buscas una app solo para ti"],
      excusas: [["Ya tengo mi método", "PHR no lo cambia: lo acompaña con práctica diaria."], ["No sé si mis estudiantes lo usarán", "El panel te muestra quién practicó."]],
      creencias: [["Es competencia", "Es una herramienta tuya, con tu criterio."], ["Es difícil de usar", "Se vincula con un código."]],
      nota: "Qué incluye exactamente está por confirmar con Deibys." } },
  { id: "colegios", nombre: "Colegios", tipo: "Venta institucional", precio: "$7.000", precioNota: "por alumno · se cotiza por WhatsApp",
    frase: "Entrenamiento mental para un curso completo.", foto: "colegios",
    que: "Licencia por alumno para instituciones. Se cotiza según el número de estudiantes y se acuerda por WhatsApp.",
    lenguaje: "Un ejercicio corto al inicio de clase. Todo el curso, un panel.",
    incluye: ["Acceso por alumno: $7.000", "Panel para el docente", "Modo niños", "Cotización por WhatsApp"],
    regalos: ["Sesión de muestra con el equipo (por confirmar)"],
    porque: ["Un solo cierre entra con decenas de estudiantes", "Los docentes ven el avance sin trabajo extra", "Se apoya en tutoras con código"], sube: "Renovación anual (por confirmar)",
    cl: { promesa: "Que el curso entrene junto.", de: "Dispersión en el aula", a: "Rutina corta de enfoque", quien: "Rectora, coordinadora o docente líder de un colegio privado que busca herramientas de apoyo para atención y hábitos de estudio.", dolor: "Tiene estudiantes distraídos y poco tiempo del calendario para algo extra.", aspira: "Una actividad corta que se pueda hacer en clase y se pueda medir.",
      si: ["Decides por la institución", "Tienes dispositivos o sala de computadores"], no: ["Buscas atender un solo caso individual"],
      excusas: [["No hay presupuesto", "$7.000 por alumno; se puede empezar con un solo curso."], ["No hay tiempo en el horario", "Son ejercicios cortos."]],
      creencias: [["Es un juego más", "Tiene método y especialista detrás."], ["Los padres no lo aceptarán", "Se muestra con evidencia de práctica."]],
      nota: "Precio por alumno publicado. Mínimos y descuentos por confirmar." } },
];

const PAGOS = [
  ["Prueba gratis", "30 créditos de regalo", "Una vez"],
  ["Prueba 7 días", "70 créditos · $24.900", "Una vez"],
  ["Mes completo", "300 créditos · $69.900", "Una vez"],
  ["Familia", "900 créditos · $159.900", "Una vez"],
  ["Pago directo 1 mes", "$49.900", "Una vez"],
  ["Pago directo 3 meses", "$133.900", "Una vez"],
  ["Evaluación funcional con Myriam", "$120.000 · 90 minutos", "Una vez"],
  ["Plan Inicio · Progreso · Intensivo", "$320.000 · $608.000 · $864.000", "Cada mes"],
  ["Plan Profesional", "$119.000", "Por confirmar"],
  ["Colegios", "$7.000 por alumno", "Por acuerdo"],
];

const SERVICIOS = [
  { n: "Evaluación funcional", p: "$120.000", d: "90 minutos, individual, obligatoria antes de cualquier plan. Es una valoración de desempeño y línea base, no un diagnóstico clínico.", para: "Toda persona que quiere acompañamiento con Myriam." },
  { n: "Plan Progreso", p: "$608.000 al mes", d: "8 sesiones virtuales de 60 minutos al mes con 5% de beneficio ($76.000 la hora). Primer pago con evaluación: $728.000.", para: "Quien ya sabe que quiere guía constante.", top: true },
  { n: "Entrenamiento grupal", p: "desde $38.000 la hora", d: "Dúo $60.000, grupo de 3 a 4 $48.000 y grupo de 5 a 8 $38.000 por persona. Solo si las evaluaciones muestran perfiles compatibles.", para: "Familias, amigos o cursos pequeños." },
];

const FUNNELS = [
  { id: "prueba", etapa: "Etapa 1 · Descubre", nombre: "Funnel Prueba gratis", oferta: "Prueba gratis · $0", color: "#FF5A3C", foto: "prueba", img: "f_prueba",
    meta: "Que muchas personas entren a la app y hagan su primer ejercicio. Desde ahí se les ofrece créditos o pago directo.",
    ruta: ["Video o anuncio", "Comenta ENTRENA", "Chat automático", "Registro en la app", "30 créditos de regalo", "Primer ejercicio", "Oferta de créditos"],
    pagina: { tit: "¿Te cuesta concentrarte? Entrena tu mente: el primer ejercicio es gratis", sub: "Regístrate y recibe 30 créditos para probar. Hay modo adultos y modo niños, y Neuro te acompaña en cada ejercicio.", cta: "Quiero mis 30 créditos",
      dolor: "Lo que te frena", dolores: ["No sabes si esto sirve para ti o es otra app que abandonas en tres días", "Sientes que te cuesta enfocarte, o ves a tu hijo disperso", "No quieres pagar antes de probar"],
      oferta_t: "Tu primer paso, sin riesgo", stack: [["30 créditos de regalo", "Para probar los ejercicios cuando quieras", "$0"], ["Primer ejercicio guiado por Neuro", "Corto, para hacerlo hoy mismo", "Incluido"], ["Modo niños y modo adultos", "Cada quien entrena a su nivel", "Incluido"], ["Mini ruta de 7 días", "Un ejercicio por día para crear el hábito (por crear)", "Incluido"]], total: "$0", totalNota: "Sin pago para empezar",
      pasos: [["Comenta ENTRENA", "Te escribimos por WhatsApp"], ["Regístrate", "Recibes tus 30 créditos"], ["Haz tu primer ejercicio", "Mira cómo se siente"]],
      faq: [["¿Es un diagnóstico?", "No. Es entrenamiento mental. No reemplaza una valoración clínica."], ["¿Sirve para niños?", "Sí, hay modo niños con ejercicios por nivel."], ["¿Cuánto tiempo toma?", "Cada ejercicio es corto. Se hace en un descanso."]],
      puntos: ["Ejercicios cortos, de unos minutos", "Modo niños y modo adultos", "Sin pago para empezar", "Neuro, tu guía en cada ejercicio"] },
    videos: [
      { t: "Demostración", h: "Haz este ejercicio conmigo. Dura un minuto.", i: "Que lo pruebe mientras ve el video.", n: "Atención y memoria", a: "Adulto que se distrae al trabajar", p: "Colombia 25-45" },
      { t: "Mito", h: "No es que seas distraído. Es que nunca entrenaste esto.", i: "Cambiar la creencia sin prometer curas.", n: "Concentración", a: "Adulto que se siente disperso", p: "Colombia 25-45" },
      { t: "Tutorial", h: "Un ejercicio de 60 segundos antes de estudiar.", i: "Dar algo útil de inmediato.", n: "Estudio", a: "Estudiantes y padres", p: "Padres 28-45" },
      { t: "Detrás de cámaras", h: "Conoce a Neuro, el que te acompaña en cada ejercicio.", i: "Humanizar la marca.", n: "Marca", a: "Niños y padres", p: "Padres 28-45" },
      { t: "Invitación", h: "Comenta ENTRENA y te mando tus 30 créditos.", i: "Llamado directo con palabra clave.", n: "Todas", a: "La que ya nos sigue", p: "Seguidores y parecidos" },
    ],
    regalos: [{ n: "Tus 30 créditos de regalo", f: "", k: "ENTRENA", d: "Se activan al registrarte en la app." }, { n: "Mini ruta de 7 días", f: "", k: "ENTRENA", d: "Un ejercicio por día. Por crear." }],
    chat: [["ella", "ENTRENA"], ["bot", "¡Hola! Soy del equipo de Piensa y Hazte Rápido. ¿El entrenamiento es para ti o para un niño?"], ["ella", "Para mi hijo"], ["bot", "Perfecto, hay modo niños. Regístrate y recibes 30 créditos de regalo para probar [enlace]"], ["bot", "Si tienes dudas, escríbeme por aquí."]] },
  { id: "habito", etapa: "Etapa 2 · Crea el hábito", nombre: "Funnel Hábito", oferta: "Créditos y pago directo · desde $24.900", color: "#FF7A2E", foto: "creditos", img: "f_habito",
    meta: "Que quien ya probó compre créditos o acceso por tiempo y entrene todos los días.",
    ruta: ["Primer ejercicio hecho", "Mensaje de seguimiento", "Oferta Prueba 7 días", "Mes completo o pago directo", "Plan Familia", "Paso a Myriam"],
    pagina: { tit: "Ya probaste. Ahora que entrenar sea un hábito, no una buena intención", sub: "Elige cómo quieres entrenar: por créditos, con acceso por tiempo o para toda la familia.", cta: "Elegir mi paquete",
      dolor: "Lo que te frena", dolores: ["Empiezas con ganas y a las dos semanas se te olvida", "Temes pagar y no usarlo", "En casa todos necesitan entrenar y no quieres comprar cuentas sueltas"],
      oferta_t: "Elige tu forma de entrenar", stack: [["Prueba 7 días · 70 créditos", "Para arrancar con constancia una semana", "$24.900"], ["Mes completo · 300 créditos", "El ritmo de quien entrena a diario", "$69.900"], ["Pago directo · 1 mes de acceso", "Sin contar créditos", "$49.900"], ["Pago directo · 3 meses", "Para sostener el hábito (≈ $1.490 al día)", "$133.900"], ["Familia · 900 créditos", "Para varios hijos o varios adultos de una casa", "$159.900"], ["Bonus Biohacking", "Incluido con tu compra", "Incluido"]], total: "Desde $24.900", totalNota: "Pago con Mercado Pago",
      pasos: [["Elige tu paquete", "El que se ajusta a tu ritmo"], ["Paga con Mercado Pago", "Se activa en tu cuenta"], ["Entrena cada día", "Unos minutos, con Neuro"]],
      faq: [["¿Puedo probar antes?", "Sí. Con tu registro tienes 30 créditos de regalo."], ["¿Se renueva solo?", "Por confirmar. Hoy se presenta como pago único."], ["¿Sirve para toda la familia?", "El paquete Familia está pensado para eso."]],
      puntos: ["Créditos o acceso por tiempo", "Modo niños y modo adultos", "Pago con Mercado Pago", "Bonus Biohacking incluido"] },
    videos: [
      { t: "Mito", h: "Practicar poco cada día vale más que mucho un solo día.", i: "Bajar la barrera de empezar.", n: "Hábito", a: "Quien probó y no siguió", p: "Usuarios de la app" },
      { t: "Demostración", h: "Así se ve una semana de entrenamiento.", i: "Mostrar constancia real.", n: "Rutina", a: "Padres y adultos", p: "Colombia 25-45" },
      { t: "Invitación", h: "Comenta HÁBITO y te cuento los paquetes.", i: "Llamado con palabra clave.", n: "Todas", a: "Quien ya entrenó una vez", p: "Usuarios de la app" },
    ],
    regalos: [{ n: "Reto de 7 días", f: "", k: "HÁBITO", d: "Un ejercicio por día con seguimiento. Por crear." }],
    chat: [["ella", "HÁBITO"], ["bot", "¡Hola! Veo que ya probaste la app. ¿Quieres entrenar tú o toda la familia?"], ["ella", "Toda la familia"], ["bot", "Para eso está el paquete Familia: 900 créditos por $159.900. Te dejo el enlace de pago [enlace]"]] },
  { id: "myriam", etapa: "Etapa 3 · Con guía profesional", nombre: "Funnel Acompañamiento", oferta: "Con Myriam · desde $120.000", color: "#FF3D6E", foto: "myriam", img: "f_myriam",
    meta: "Convertir a quien ya probó la app en alguien que empieza con evaluación y primer mes.",
    ruta: ["Video o anuncio", "Comenta EVALÚA", "Chat automático", "Cotizador", "Evaluación $120.000", "Plan Inicio, Progreso o Intensivo", "Reevaluación a 3 meses"],
    pagina: { tit: "Practicar solo cansa. Empieza con una evaluación y sigue con una guía", sub: "Myriam Beltrán evalúa cómo trabaja hoy tu mente y arma contigo un plan. El primer pago es evaluación más el primer mes.", cta: "Cotizar mi plan",
      dolor: "Lo que te frena", dolores: ["No sabes por dónde empezar ni qué necesitas trabajar", "Practicas sin guía y no ves si avanzas", "Te preocupa gastar en algo sin un plan claro"],
      oferta_t: "Tu primer mes, completo", stack: [["Evaluación funcional cognitiva", "90 minutos, individual, con Myriam", "$120.000"], ["Plan Inicio · 4 sesiones", "Sesiones virtuales de 60 minutos", "$320.000"], ["Plan con metas a 30, 60 y 90 días", "Claro, por escrito", "Incluido"], ["Ejercicios de la app entre sesiones", "Práctica de 15 a 20 minutos al día", "Incluido"], ["Reevaluación a 3 meses", "Para ver el avance (por confirmar si va incluida)", "Por confirmar"]], total: "$440.000", totalNota: "Primer pago: evaluación + primer mes",
      pasos: [["Cotiza", "Mira tu primer pago"], ["Evaluación de 90 minutos", "Myriam define tu punto de partida"], ["Sesiones y práctica", "Un plan que se sostiene"]],
      faq: [["¿Es diagnóstico clínico?", "No. Es una valoración de desempeño y línea base."], ["¿Puedo pagar solo la evaluación?", "Sí, $120.000 pago único."], ["¿Y si prefiero grupal?", "Hay entrenamiento grupal, por confirmar tarifa."]],
      puntos: ["Evaluación de 90 minutos, individual", "Plan por mes, no por paquete de 80 horas", "Sesiones virtuales de 60 minutos", "Práctica autónoma de 15 a 20 minutos al día"] },
    videos: [
      { t: "Autoridad", h: "Esto es lo primero que hace Myriam con cada persona.", i: "Mostrar el método y su criterio profesional.", n: "Funciones ejecutivas", a: "Adulto o padre que quiere guía", p: "Colombia 28-50" },
      { t: "Objeción", h: "“Eso lo puedo hacer solo.” Esto pasa cuando practicas sin guía.", i: "Tumbar la excusa de hacerlo solo.", n: "Acompañamiento", a: "Quien ya probó y lo abandonó", p: "Quienes usaron la app" },
      { t: "Historia", h: "Llegó diciendo que no se concentraba. Esto fue lo que miramos primero.", i: "Caso contado sin datos personales ni promesas.", n: "Proceso", a: "Padres e hijos", p: "Padres 28-45" },
      { t: "Invitación", h: "Empieza con una evaluación. Comenta EVALÚA.", i: "Llamado con palabra clave.", n: "Todas", a: "Interesados", p: "Quienes escribieron EVALÚA" },
    ],
    regalos: [{ n: "Cotizador PHR", f: "", k: "EVALÚA", d: "Cotiza solo, con tarifas fijas. Por conectar." }],
    chat: [["ella", "EVALÚA"], ["bot", "¡Hola! Para empezar con Myriam se hace una evaluación de 90 minutos. ¿Es para ti o para otra persona?"], ["ella", "Para mí"], ["bot", "Te dejo el cotizador para ver el primer pago [enlace]. El plan final lo confirma Myriam después de la evaluación."]] },
  { id: "profesional", etapa: "Etapa 4 · Para quien acompaña", nombre: "Funnel Profesional", oferta: "Plan Profesional · $119.000", color: "#FF9A1F", foto: "profesional", img: "f_profesional",
    meta: "Atraer tutoras, terapeutas y docentes que traigan a sus propias personas.",
    ruta: ["Contenido de autoridad", "Escribe PROFE", "Chat", "Demo del panel", "Contrato por WhatsApp", "Código para estudiantes"],
    pagina: { tit: "Entre sesión y sesión, tus estudiantes también entrenan. Y tú lo ves", sub: "Vincula a cada persona con un código y mira quién practicó, sin pedir fotos ni mensajes.", cta: "Quiero ver el panel",
      dolor: "Lo que te frena", dolores: ["No sabes si tus estudiantes practican entre sesiones", "Preparar material extra te quita horas", "Quieres sumar tecnología sin cambiar tu método"],
      oferta_t: "Todo para acompañar mejor", stack: [["Plan Profesional", "Para tutoras, terapeutas y docentes", "$119.000"], ["Código por estudiante", "Cada persona queda vinculada a ti", "Incluido"], ["Panel de seguimiento", "Ves quién practicó y cuándo", "Incluido"], ["Peticiones desde el panel", "Pide ejercicios o ajustes", "Incluido"], ["Soporte por WhatsApp", "Te acompañamos al empezar", "Incluido"], ["Guía rápida del panel", "Para arrancar el mismo día (por crear)", "Incluido"]], total: "$119.000", totalNota: "Se contrata por WhatsApp · periodicidad por confirmar",
      pasos: [["Escribe PROFE", "Te mostramos el panel"], ["Activamos tu plan", "Por WhatsApp"], ["Entrega los códigos", "Tus estudiantes se vinculan"]],
      faq: [["¿Cambia mi método?", "No. PHR se suma como práctica entre sesiones."], ["¿Cuántos estudiantes puedo vincular?", "Por confirmar."], ["¿Cómo pago?", "Se contrata por WhatsApp."]],
      puntos: ["Código por estudiante", "Seguimiento de práctica", "Peticiones desde el panel", "Soporte por WhatsApp"] },
    videos: [
      { t: "Demostración", h: "Así ves quién practicó en tu grupo.", i: "Mostrar el panel.", n: "Docentes", a: "Tutora o docente", p: "Colombia 25-55" },
      { t: "Objeción", h: "“Ya tengo mi método.” Mira cómo se suma.", i: "No competir con su método.", n: "Terapeutas", a: "Profesional independiente", p: "Colombia 28-55" },
    ],
    regalos: [{ n: "Guía rápida del panel", f: "", k: "PROFE", d: "Por crear." }],
    chat: [["ella", "PROFE"], ["bot", "¡Hola! ¿Trabajas con estudiantes o con consultantes?"], ["ella", "Con estudiantes"], ["bot", "Te muestro el panel y cómo se vinculan con un código. ¿Te escribo por WhatsApp?"]] },
  { id: "colegios", etapa: "Etapa 5 · Instituciones", nombre: "Funnel Colegios", oferta: "Colegios · $7.000 por alumno", color: "#B4552D", foto: "colegios", img: "f_colegios",
    meta: "Conseguir una llamada con la persona que decide en el colegio y cotizar por número de alumnos.",
    ruta: ["Contenido de autoridad", "Formulario", "Llamada", "Propuesta en PDF", "Piloto con un curso", "Renovación"],
    pagina: { tit: "Atención y concentración en el aula: empieza con un solo curso", sub: "Ejercicios cortos, panel para el docente y precio por alumno. Un piloto chico antes de decidir.", cta: "Pedir propuesta",
      dolor: "Lo que te frena", dolores: ["Los estudiantes llegan dispersos y el horario no da para más", "Los docentes no tienen tiempo de preparar material nuevo", "Antes de invertir necesitas ver que funciona en tu colegio"],
      oferta_t: "Un piloto sin complicarte", stack: [["Piloto con un curso", "Empiezas chico, con un solo grupo", "Incluido"], ["Precio por alumno", "Ejemplo: curso de 30 alumnos = $210.000 (periodicidad por confirmar)", "$7.000"], ["Panel para el docente", "Ve quién practicó", "Incluido"], ["Ejercicios de minutos", "Caben en cualquier horario", "Incluido"], ["Propuesta en PDF", "Para presentar a directivas (por crear)", "Incluido"], ["Soporte por WhatsApp", "Directo con el equipo", "Incluido"]], total: "$7.000 por alumno", totalNota: "Cotización a la medida",
      pasos: [["Pide la propuesta", "Dinos cuántos alumnos"], ["Piloto con un curso", "Un grupo, unas semanas"], ["Decide con datos", "Renueva o amplía"]],
      faq: [["¿Es una terapia?", "No. Es entrenamiento mental complementario, sin diagnóstico."], ["¿Cuánto tiempo quita?", "Son ejercicios de minutos."], ["¿Quién paga?", "Cotizamos al colegio. Se puede definir por familia, por confirmar."]],
      puntos: ["Precio por alumno", "Panel para el docente", "Piloto con un solo curso", "Soporte por WhatsApp"] },
    videos: [
      { t: "Autoridad", h: "Qué le pedimos a un colegio para empezar.", i: "Mostrar que el inicio es chico.", n: "Instituciones", a: "Rectora o coordinadora", p: "Colegios privados" },
      { t: "Objeción", h: "“No tenemos tiempo en el horario.” Son minutos.", i: "Tumbar la excusa del tiempo.", n: "Docentes", a: "Docente líder", p: "Colegios privados" },
    ],
    regalos: [{ n: "Propuesta para colegios", f: "", k: "COLEGIO", d: "Por crear." }],
    chat: [["ella", "COLEGIO"], ["bot", "¡Hola! ¿Cuántos estudiantes tiene el curso donde quieren empezar?"], ["ella", "Unos 30"], ["bot", "Te armo la cotización con el precio por alumno y te la envío por WhatsApp."]] },
];

const CAMPANAS = [
  { f: "prueba", n: "PRUEBA · Registros · padres y adultos", obj: "Clientes potenciales", pres: 5, meta: "Registro < $2.000 COP (propuesta)", pub: "Adultos 25-45 y madres/padres 28-45 en Colombia", pais: "CO", cre: "Demostración + Mito" },
  { f: "prueba", n: "PRUEBA · Mensajes · palabra ENTRENA", obj: "Mensajes", pres: 3, meta: "Chat barato (por medir)", pub: "Parecidos a quienes ya se registraron", pais: "CO", cre: "Invitación" },
  { f: "myriam", n: "EVALÚA · Mensajes · quienes ya usaron la app", obj: "Mensajes", pres: 6, meta: "Evaluación por definir", pub: "Quienes agotaron la prueba o pausaron créditos", pais: "CO", cre: "Autoridad + Objeción" },
  { f: "profesional", n: "PROFE · Clientes potenciales · docentes", obj: "Clientes potenciales", pres: 4, meta: "Lead < por definir", pub: "Docentes y terapeutas", pais: "CO", cre: "Demostración" },
  { f: "colegios", n: "COLEGIO · Clientes potenciales · rectores", obj: "Clientes potenciales", pres: 4, meta: "Llamada por definir", pub: "Directivos de colegios privados", pais: "CO", cre: "Autoridad" },
];
const ESTRATEGIA = [
  ["Por qué Colombia primero", "Todos los precios y el cobro están hechos en pesos y con Mercado Pago. Otros países se estudian después."],
  ["Fase 1 · Probar (2 semanas)", "Presupuesto bajo, 2 a 3 videos por campaña. Se mira cuál trae el registro más barato."],
  ["Fase 2 · Quedarse con lo que sirve", "Se apagan los videos caros y se sube el presupuesto de los que cumplen."],
  ["Fase 3 · Escalar", "Públicos parecidos a quienes compraron créditos y una oferta nueva por vez."],
  ["Cómo se mide", "Cada registro y cada compra se cuentan en el panel de PHR."],
];

const SEMANAS = [
  { tema: "Semana 1 · Qué es PHR", dias: [["Reel", "Haz este ejercicio conmigo: un minuto", "prueba"], ["Carrusel", "3 mitos sobre la concentración", "prueba"], ["Historias", "Conoce a Neuro", "prueba"], ["Reel", "No eres distraído: nunca lo entrenaste", "prueba"], ["Reel", "Comenta ENTRENA y recibe 30 créditos", "prueba"], ["Foto", "Así se ve un ejercicio por dentro", "prueba"], ["Historias", "Pregunta: ¿qué te cuesta más, atender o recordar?", "prueba"]] },
  { tema: "Semana 2 · Para familias", dias: [["Reel", "Un ejercicio de 60 segundos antes de estudiar", "prueba"], ["Carrusel", "Cómo practicar en casa sin pelear", "prueba"], ["Historias", "Modo niños: un ejercicio paso a paso", "prueba"], ["Reel", "Mi hijo se dispersa: por dónde empezar", "myriam"], ["Reel", "Comenta ENTRENA", "prueba"], ["Foto", "Neuro y los ejercicios del día", "prueba"], ["Historias", "Respuestas a sus preguntas", "prueba"]] },
  { tema: "Semana 3 · Con Myriam", dias: [["Reel", "Esto es lo primero que hace Myriam", "myriam"], ["Carrusel", "Qué es una evaluación funcional (y qué no)", "myriam"], ["Historias", "Un día de sesión", "myriam"], ["Reel", "Hacerlo solo vs hacerlo con guía", "myriam"], ["Reel", "Comenta EVALÚA", "myriam"], ["Foto", "Myriam en sesión", "myriam"], ["Historias", "Preguntas para Myriam", "myriam"]] },
  { tema: "Semana 4 · Profesionales y colegios", dias: [["Reel", "Así ves quién practicó en tu grupo", "profesional"], ["Carrusel", "Cómo se vincula un estudiante con código", "profesional"], ["Historias", "Panel del docente", "profesional"], ["Reel", "Qué le pedimos a un colegio para empezar", "colegios"], ["Reel", "Comenta PROFE o COLEGIO", "profesional"], ["Foto", "Detrás del equipo PHR", "colegios"], ["Historias", "Resumen del mes", "prueba"]] },
];
const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const CONFIRMAR = [
  "Si Myriam aprobó las tarifas de la propuesta de agosto (hora $80.000, planes, grupos)",
  "Qué incluye exactamente el Plan Profesional de $119.000",
  "Mínimos y descuentos de Colegios ($7.000 por alumno)",
  "Si los paquetes de créditos y el pago directo siguen en los precios publicados",
  "Instagram, TikTok y WhatsApp oficiales que irán en los videos",
  "Si se anuncia fuera de Colombia y con qué moneda",
  "Presupuesto mensual de anuncios",
  "Qué resultados reales se pueden mostrar sin prometer efectos clínicos",
  "Si las tutoras con código se ofrecen como oferta propia",
  "Dominio y página oficial de la marca",
];

const CONJUNTOS = [
  [{ n: "Intereses · adultos", pub: "Adultos 25-45 · productividad, estudio, memoria", ubi: "Reels y Feed", p: 3 }, { n: "Intereses · padres", pub: "Madres y padres 28-45 · educación de los hijos", ubi: "Reels y Feed", p: 2 }],
  [{ n: "Parecidos a registrados", pub: "Público parecido a quienes ya se registraron", ubi: "Reels e Historias", p: 3 }],
  [{ n: "Usaron la app", pub: "Quienes agotaron sus créditos de regalo", ubi: "Feed e Historias", p: 6 }],
  [{ n: "Docentes y terapeutas", pub: "Docentes y terapeutas 25-55", ubi: "Feed y Reels", p: 4 }],
  [{ n: "Directivos", pub: "Directivos de colegios privados", ubi: "Feed", p: 4 }],
];
const BOTON = { "Clientes potenciales": "Registrarte", "Mensajes": "Enviar mensaje", "Ventas": "Comprar" };

const MARCA = {
  usuario: "@piensayhazterapido (por confirmar)", firma: "BeGrow Team",
  frase: "Entrena tu mente unos minutos al día.",
  posicion: "Entrenamiento mental claro, corto y con guía profesional cuando se necesita.",
  papel: "Primero pruebas. Si te sirve, sigues.",
  quien: "Piensa y Hazte Rápido es una app de entrenamiento mental con ejercicios para adultos y niños, acompañada por Myriam Beltrán como especialista. Se compra por créditos, por tiempo o con acompañamiento profesional.",
  bio: ["Entrena tu mente", "Ejercicios cortos · modo niños y adultos", "Con guía de Myriam Beltrán", "30 créditos de regalo al registrarte"],
  llamado: "ENTRENA", comunidad: "Comunidad PHR",
  orden: "Primero que prueben gratis. Después créditos o pago directo. Después acompañamiento.",
  reservado: "Nada de diagnósticos ni de promesas clínicas. PHR es entrenamiento.",
  avatares: [
    { n: "Adulto que se dispersa", e: "25 a 45 años · Colombia", d: "Trabaja o estudia, siente que le cuesta concentrarse y quiere algo corto que pueda sostener." },
    { n: "Madre o padre", e: "28 a 45 años · Colombia", d: "Quiere apoyar a su hijo con atención y hábitos de estudio, sin pelear y sin pagar algo largo antes de probar." },
  ],
  limites: ["Diagnósticos o curas", "Datos de menores", "Nombres de personas atendidas", "Cifras sin respaldo"],
};

const PEDIDOS = [
  ["Sala de estrategia de PHR", "ofertas, clienta ideal, embudos, tráfico, contenido y calendario.", "#/"],
  ["Ofertas con precios reales", "Salen de la app y de la propuesta de tarifas de agosto. Lo no confirmado está marcado.", "#/ofertas"],
  ["Una clienta ideal por oferta", "Propuesta de la agencia para cada una, por confirmar.", "#/ofertas"],
  ["Embudos por oferta", "Prueba gratis, acompañamiento, profesional y colegios.", "#/funnels"],
  ["Calendario de 28 días", "Cuatro semanas con un funnel por día.", "#/calendario"],
];
const ANTES = ["La app y los precios publicados no cambian", "Nada de diagnósticos ni promesas clínicas", "Todo texto en español"];
const TIPOS = [
  ["Demostración", "Un ejercicio hecho en pantalla, para probar mientras ven el video.", "Haz este ejercicio conmigo. Dura un minuto.", "monitor-play"],
  ["Mito", "Cambiar una creencia sin prometer curas.", "No es que seas distraído: nunca lo entrenaste.", "shield-question"],
  ["Tutorial", "Un consejo que se usa hoy mismo.", "Un ejercicio de 60 segundos antes de estudiar.", "list-checks"],
  ["Historia", "Un caso contado sin datos personales.", "Llegó diciendo que no se concentraba.", "book-open"],
  ["Objeción", "Tumbar la excusa antes de que la digan.", "“Lo puedo hacer solo.”", "shield-question"],
  ["Autoridad", "Lo que hace Myriam con cada persona.", "Esto es lo primero que miramos.", "award"],
  ["Detrás de cámaras", "Neuro y el equipo.", "Conoce a Neuro.", "camera"],
  ["Invitación", "Un solo llamado con palabra clave.", "Comenta ENTRENA.", "megaphone"],
];
const FORMATOS = [["Reel", "3 por semana", "20 a 40 segundos. Gancho en los primeros 2 segundos."], ["Carrusel", "1 por semana", "6 a 8 imágenes, una idea por imagen."], ["Historias", "1 día por semana", "4 a 6 seguidas con encuesta."], ["Foto", "1 por semana", "Una imagen con un texto corto."]];
const PILARES = [
  ["Entrenamiento", "Ejercicios y cómo hacerlos.", "brain"],
  ["Familia", "Cómo practicar en casa con niños.", "users"],
  ["Mitos", "Lo que se cree sobre la concentración.", "shield-question"],
  ["Método", "Lo que hace Myriam y por qué.", "award"],
  ["Producto", "Cómo funciona la app y los créditos.", "layout-list"],
];
const MINISERIES = [
  ["Serie 1", "Un ejercicio en un minuto", "Cada video muestra un ejercicio real de la app, para hacerlo mientras ves."],
  ["Serie 2", "Mitos de la concentración", "Cada video tumba una creencia, sin prometer curas."],
  ["Serie 3", "Un día con Myriam", "Cómo es una evaluación y una sesión."],
];
const FORMATO = ["Gancho específico", "Problema reconocible", "Acción concreta", "Cierre o pregunta"];
const TEMAS = [
  ["Atención", "Por qué cuesta mantener la atención y cómo practicarla.", "No es que seas distraído."],
  ["Memoria", "Ejercicios cortos de memoria.", "Un minuto de memoria antes de dormir."],
  ["Velocidad mental", "Ejercicios de rapidez.", "Piensa y hazte rápido."],
  ["Niños", "Modo niños y práctica en casa.", "Practicar sin pelear."],
  ["Hábito", "Cómo sostener 10 minutos al día.", "Poco, todos los días."],
  ["Evaluación", "Qué se mira y qué no.", "Una evaluación no es un diagnóstico."],
  ["Familia", "Un solo paquete para varios.", "Una cuenta para toda la casa."],
  ["Colegios", "Ejercicios cortos al inicio de clase.", "Un ejercicio antes de empezar."],
];
const HISTORIAS = [
  ["De la marca", ["Por qué nació Piensa y Hazte Rápido", "Quién es Neuro", "Quién es Myriam y qué hace"]],
  ["De los usuarios (con permiso)", ["Qué dijo un padre tras la primera semana", "Un adulto que sostuvo 10 minutos diarios", "Un docente con su curso"]],
];
const IDEAS = ["Haz este ejercicio conmigo", "3 mitos sobre la concentración", "Conoce a Neuro", "Un ejercicio antes de estudiar", "Cómo practicar con niños", "Lo primero que hace Myriam", "Evaluación funcional: qué es y qué no", "Cuánto practicar al día", "Qué son los créditos", "Prueba 7 días vs pago directo", "Por qué un plan por mes", "Un día de sesión", "Hacerlo solo vs con guía", "Cómo ve el docente el avance", "Qué le pedimos a un colegio", "Mitos de la memoria", "Un ejercicio de velocidad", "Qué es el modo niños", "Qué es el Bonus Biohacking", "Preguntas frecuentes"];
const GANCHOS = ["Si te distraes al trabajar, prueba esto.", "Un minuto. Un ejercicio. Hazlo conmigo.", "No es que seas distraído.", "Esto le pasa a muchos niños al estudiar.", "Antes de pagar nada, pruébalo.", "Tu mente también se entrena.", "El error al practicar solo.", "Lo primero que miramos en una evaluación.", "Esto no es un diagnóstico.", "Si eres docente, mira esto.", "Una cuenta para toda la familia.", "10 minutos al día.", "Esto no te lo dicen de la concentración.", "Mira cómo es un ejercicio por dentro.", "Para quien ya probó y lo dejó."];
const PREGUNTAS = ["¿Cuál es el nombre oficial del perfil y de la página?", "¿Qué casos reales se pueden mostrar con permiso?", "¿Qué dice Myriam que nunca debe prometerse?", "¿Qué ejercicio es el mejor para mostrar en un video de un minuto?", "¿Cuánto dura un ejercicio en promedio?", "¿Qué hace diferente a PHR de otras apps?", "¿Qué pasa cuando se acaban los créditos?", "¿Cómo funciona el Bonus Biohacking?"];
const FALTA = ["Perfil oficial de Instagram y de TikTok", "Fotos y videos reales de Myriam en sesión (con permiso)", "Grabaciones de pantalla de cada ejercicio", "3 a 5 cuentas que les gustan como referencia", "Voz de Neuro (por definir)"];

const CLIENTAS = { idea: "La clienta de PHR no busca un diagnóstico: busca algo concreto que pueda hacer hoy. Cada oferta la lleva a un paso más: probar, sostener o ser acompañada.", madre: "Tu mente se entrena: un poco cada día vale más que mucho un solo día.", matiz: "No prometemos curas. Prometemos un entrenamiento claro, corto y con guía cuando se necesita.", identidad: "No esperes a concentrarte para empezar: empieza para concentrarte.", tono: "Cercano, sin tecnicismos y sin promesas clínicas.", raiz: ["Esto no es para mí.", "Seguro es otra app que dejaré.", "Necesito mucho tiempo.", "Si no tengo un diagnóstico, no sirve.", "Mi hijo no va a querer."], accion: [["Probar", "Entra a la app y haz un ejercicio gratis."], ["Sostener", "Elige créditos o pago directo y practica a diario."], ["Ser acompañada", "Empieza con evaluación y un plan con Myriam."], ["Acompañar a otros", "Profesionales y colegios usan el panel."]], precio: "Empieza por lo gratis. Después, el paquete más chico: la Prueba 7 días. No hace falta decidir todo hoy." };
