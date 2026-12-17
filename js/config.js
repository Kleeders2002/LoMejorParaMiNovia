/* ============================================================
   CONFIG — Única fuente de verdad de la página.
   Para personalizar fechas, recuerdos, el regalo de los 500
   días o los efectos: edita SOLO este archivo.
   ============================================================ */

/** Fecha en la que comenzó nuestra historia (4 de agosto de 2025).
 *  El contador de días grandes se calcula a partir de aquí. */
export const START_DATE = { year: 2025, month: 8, day: 4 };

/** Rango que cubre el calendario: julio 2025 → diciembre 2027. */
export const CALENDAR_RANGE = {
    firstMonth: { year: 2025, month: 7 },   // julio 2025
    lastMonth:  { year: 2027, month: 12 },  // diciembre 2027
};

/** Mes que se muestra al abrir la página (agosto 2025, "nuestro mes"). */
export const INITIAL_MONTH = { year: 2025, month: 8 };

/** Días especiales del calendario.
 *  - `date`:   'YYYY-MM-DD'
 *  - `title`:  título opcional de la ventana del recuerdo
 *  - `note`:   mensaje opcional bajo el título
 *  - `images`: fotos del recuerdo (si hay varias, se navegan con ‹ ›)
 *  - `thumb`:  miniatura que se muestra en la casilla del calendario
 *
 *  → PARA AÑADIR UN DÍA NUEVO, copia esta línea y edítala:
 *    { date: '2027-01-15', images: ['recuerdos/2027-01-15-1.jpg'], thumb: 'thumbs/2027-01-15-1.jpg' },
 */
export const SPECIAL_DAYS = [
    // Los dos días inolvidables de la carta
    {
        date: '2025-08-04',
        title: 'El inicio de nuestra historia',
        note: 'Hay cosas que se deben vivir con la persona indicada, y estas definitivamente son unas de esas…',
    },
    {
        date: '2025-08-14',
        title: 'El día que te canté y nuestras almas se conectaron',
        note: 'Cantarte esa canción definitivamente ha sido una de las mejores experiencias que he vivido en mi vida.',
    },

    // Recuerdos de la historia original
    { date: '2025-07-04', title: 'Un recuerdo de julio', images: ['foto3.jpg'], thumb: 'thumbs/foto3.jpg' },
    { date: '2025-07-22', title: 'Un recuerdo de julio', images: ['foto5.jpg'], thumb: 'thumbs/foto5.jpg' },
    { date: '2025-07-27', title: 'Un recuerdo de julio', images: ['foto6.jpg'], thumb: 'thumbs/foto6.jpg' },
    { date: '2025-08-08', title: 'Un recuerdo de agosto', images: ['foto8.jpg', 'foto10.jpg'], thumb: 'thumbs/foto8.jpg' },

    // Nuestros días (cada foto en su fecha, tal como fueron tomadas)
    { date: '2025-12-31', images: ['recuerdos/2025-12-31-1.jpg'], thumb: 'thumbs/2025-12-31-1.jpg' },
    { date: '2026-01-02', images: ['recuerdos/2026-01-02-1.jpg'], thumb: 'thumbs/2026-01-02-1.jpg' },
    { date: '2026-01-16', images: ['recuerdos/2026-01-16-1.jpg'], thumb: 'thumbs/2026-01-16-1.jpg' },
    { date: '2026-02-17', images: ['recuerdos/2026-02-17-1.jpg'], thumb: 'thumbs/2026-02-17-1.jpg' },
    { date: '2026-03-04', images: ['recuerdos/2026-03-04-1.jpg'], thumb: 'thumbs/2026-03-04-1.jpg' },
    { date: '2026-03-18', images: ['recuerdos/2026-03-18-1.jpg'], thumb: 'thumbs/2026-03-18-1.jpg' },
    { date: '2026-04-05', images: ['recuerdos/2026-04-05-1.jpg', 'recuerdos/2026-04-05-2.jpg', 'recuerdos/2026-04-05-3.jpg'], thumb: 'thumbs/2026-04-05-1.jpg' },
    { date: '2026-05-04', images: ['recuerdos/2026-05-04-1.jpg'], thumb: 'thumbs/2026-05-04-1.jpg' },
    { date: '2026-05-17', images: ['recuerdos/2026-05-17-1.jpg', 'recuerdos/2026-05-17-2.jpg', 'recuerdos/2026-05-17-3.jpg', 'recuerdos/2026-05-17-4.jpg', 'recuerdos/2026-05-17-5.jpg', 'recuerdos/2026-05-17-6.jpg'], thumb: 'thumbs/2026-05-17-1.jpg' },
    { date: '2026-05-31', images: ['recuerdos/2026-05-31-1.jpg'], thumb: 'thumbs/2026-05-31-1.jpg' },
    { date: '2026-06-14', images: ['recuerdos/2026-06-14-1.jpg'], thumb: 'thumbs/2026-06-14-1.jpg' },
    { date: '2026-08-04', images: ['recuerdos/2026-08-04-1.jpg', 'recuerdos/2026-08-04-2.jpg'], thumb: 'thumbs/2026-08-04-1.jpg' },
    { date: '2026-08-26', images: ['recuerdos/2026-08-26-1.jpg'], thumb: 'thumbs/2026-08-26-1.jpg' },
    { date: '2026-09-09', images: ['recuerdos/2026-09-09-1.jpg'], thumb: 'thumbs/2026-09-09-1.jpg' },
    { date: '2026-09-17', images: ['recuerdos/2026-09-17-1.jpg', 'recuerdos/2026-09-17-2.jpg'], thumb: 'thumbs/2026-09-17-1.jpg' },
    { date: '2026-10-16', images: ['recuerdos/2026-10-16-1.jpg'], thumb: 'thumbs/2026-10-16-1.jpg' },
    { date: '2026-10-22', images: ['recuerdos/2026-10-22-1.jpg'], thumb: 'thumbs/2026-10-22-1.jpg' },
];

/** Ritmo de las partículas (milisegundos entre apariciones y vida de cada una). */
export const PARTICLE_SETTINGS = {
    dust:     { everyMs: 1800, lifetimeMs: 14000 },  // polvo dorado
    petals:   { everyMs: 1600, lifetimeMs: 15000 },  // pétalos
    notes:    { everyMs: 4500, lifetimeMs: 12000 },  // notas musicales
    sparkles: { everyMs: 2400, lifetimeMs: 5000 },   // destellos
};

/* ============================================================
   🎁 REGALO DE LOS 500 DÍAS — 17 de diciembre de 2026
   ACTIVADO: la página abre de inmediato (UNLOCK_DATE ya pasó).
   Si algún día quieres la versión con espera:
     · hour: 12 en UNLOCK_DATE → abre a mediodía.
     · COUNTDOWN_FROM hour: 11 → de 11:00 a 12:00, cuenta regresiva.
   Dentro de la página hay una sección con el test: al completarlo
   ella gana un deseo, que él se compromete a cumplir.
   Para probar: ?preview (marca el test como hecho en ese navegador)
   y ?reset lo borra. ?at=2026-12-16T23:00 ensaya el modo osito.
   ============================================================ */

/** Prefijo de las claves de progreso del test en localStorage. */
export const STORAGE_PREFIX = 'lomejor500';

/** Correo donde llegará el deseo que ella escriba y envíe. */
export const WISH_EMAIL = 'kleesteban27@gmail.com';

/** Hora de apertura del regalo, hora local de ELLA.
 *  ACTIVA YA: 00:00 del 17-dic-2026 (ya pasó) → la página abre al instante.
 *  Para volver al plan con cuenta regresiva, restaura hour: 12 (mediodía)
 *  y COUNTDOWN_FROM hour: 11 — de 11:00 a 12:00 se verá la cuenta regresiva. */
export const GATE = {
    UNLOCK_DATE: { year: 2026, month: 12, day: 17, hour: 0, minute: 0 },

    /** La cuenta regresiva aparece a partir de las 11:00 del mismo día. */
    COUNTDOWN_FROM: { hour: 11, minute: 0 },

    /* Pantalla de mantenimiento (antes de las 11:00) */
    TITLE: 'Esta página está en mantenimiento, mi BUBU',
    SUBTITLE: 'Tu osito está trabajando en ella…',
    CONSOLE_LABEL: 'osito-dev · construyendo tu regalo',
    FOOTNOTE: 'Vuelve muy pronto',
    STATUS_MESSAGES: [
        '> Cargando recuerdos… ✓',
        '> Compilando 500 días de amor…',
        '> Duplicando abrazos… ERROR: desbordamiento de amor 💘',
        '> Alimentando al osito… 🍪',
        '> Puliendo cada foto nuestra…',
        '> Calibrando latidos… ♥',
        '> Renombrando "te quiero" a "te amo"…',
        '> Ensamblando sorpresa… casi casi',
    ],

    /* Cuenta regresiva (11:00 → 12:00) */
    COUNTDOWN_BADGE: 'Hoy · 17 de diciembre',
    COUNTDOWN_TITLE: 'Felices 500 días, mi BUBU',
    COUNTDOWN_SUB: 'Medio millar de días juntos. A las 12:00 en punto se abre tu regalo.',
    COUNTDOWN_LABEL: 'Se abre en',
    COUNTDOWN_UNITS: ['horas', 'min', 'seg'],
    COUNTDOWN_FOOTNOTE: 'La página se abrirá sola a mediodía. No tienes que hacer nada, solo volver.',
};

/** Test de los 500 días: 10 preguntas intercaladas.
 *  - type:'choice' → pregunta normal (options / correct / aww)
 *  - type:'game'   → mini-juego (game / title / hint)
 *
 *  → EDITA las preguntas normales a tu gusto: `correct` es el
 *    índice (0-3) de la opción buena. Si ella se equivoca igual
 *    continúa: es imposible perder, solo se puede amar más.
 *    Cada juego completado también suma acierto: máximo real, 10/10.
 *  → La pregunta de los "500 días" asume que la juega el 17 de diciembre. */
export const QUIZ = {
    /* Sección dentro de la página: la promesa del deseo */
    SLOT_BADGE: 'Un deseo escondido',
    SLOT_TITLE: 'Hay algo más para ti',
    SLOT_TEXT: 'Este test guarda una promesa: si lo completas, tendrás un deseo. El que tú elijas — de verdad, cualquiera — y yo me encargo de cumplírtelo.',
    SLOT_CTA: 'Comenzar el test',
    SLOT_DONE_BADGE: 'Deseo concedido',
    SLOT_DONE_TITLE: 'Ya puedes pedir tu deseo',
    SLOT_DONE_TEXT: 'Completaste el test de nosotros. Tu deseo está aprobado: dime cuál es cuando quieras, y lo hago realidad.',
    SLOT_DONE_SCORE: 'Tu resultado: {score} de 10.',

    /* Flujo del test */
    INTRO_TITLE: 'Antes de tu deseo',
    INTRO_TEXT: 'Diez preguntas sobre nosotros: cinco de memoria y cinco jueguitos. No se puede perder; solo se puede amar más.',
    INTRO_BUTTON: 'Empezar',

    NEXT_BUTTON: 'Seguir',
    WRONG_PREFIX: 'Casi… la respuesta era:',
    GAME_WON: '¡Lo lograste!',

    QUESTIONS: [
        // 1 · Pregunta normal
        {
            type: 'choice',
            q: '¿Cómo te llamaba al inicio?',
            options: ['Mi Sol ☀️', 'Mi Naranjita 🍊', 'Mi amor 😍', 'Mi Novia 💕'],
            correct: 0,
            aww: 'Mi Sol… así te llamaba cuando esto apenas comenzaba. Y no has parado de brillar.',
        },

        // 2 · Juego: memoria con nuestras fotos
        {
            type: 'game',
            game: 'memory',
            title: 'Encuentra nuestras parejas',
            hint: 'Toca dos cartas: si es la misma foto de nosotros, quedan reveladas. Encuentra las 6 parejas',
            pairs: ['memoria/foto2.jpg', 'memoria/foto3.jpg', 'memoria/foto4.jpg', 'memoria/foto7.jpg', 'memoria/foto9.jpg', 'memoria/foto10.jpg'],
        },

        // 3 · Pregunta normal
        {
            type: 'choice',
            q: '¿Qué día comenzó nuestra historia?',
            options: ['4 de agosto de 2025', '14 de agosto de 2025', '1 de enero de 2025', '25 de diciembre de 2024'],
            correct: 0,
            aww: 'El día más importante de mi vida… y ahora también del calendario.',
        },

        // 4 · Juego: osito impostor
        {
            type: 'game',
            game: 'impostor',
            title: 'Encuentra al osito impostor',
            hint: 'Uno de estos ositos no es como los demás… tócalo. ¡Son 3 rondas y crecen!',
        },

        // 5 · Pregunta normal (juega el 17-dic: ¡es el día 500!)
        {
            type: 'choice',
            q: '¿Cuántos días llevamos juntos hoy?',
            options: ['100 días', '365 días', '500 días', 'Un montón ♾️'],
            correct: 2,
            aww: '¡500! Y eso es solo el principio: quiero infinitos más a tu lado.',
        },

        // 6 · Juego: medidor de amor
        {
            type: 'game',
            game: 'meter',
            title: 'Sube el medidor de amor a 500%',
            hint: 'Toca, toca, toca el corazón hasta desbordarlo',
        },

        // 7 · Pregunta normal
        {
            type: 'choice',
            q: '¿Quién preparó esta página para ti?',
            options: ['Cupido 🏹', 'Los duendes navideños 🧝', 'Tu osito 🧸💻', 'Un asistente de internet 🤖'],
            correct: 2,
            aww: 'Tu osito programó todo esto solo para verte sonreír.',
        },

        // 8 · Juego: repite la melodía
        {
            type: 'game',
            game: 'simon',
            title: 'Repite la melodía de amor',
            hint: 'Los corazones brillan en orden… memoriza y repítelo',
        },

        // 9 · Pregunta normal
        {
            type: 'choice',
            q: '¿Cuánto te ama tu osito?',
            options: ['Mucho', 'Muchísimo', '500%', 'Más de lo que las palabras alcanzan 💘'],
            correct: 3,
            aww: 'Y mañana te amará un poquito más que hoy. Esa es la regla.',
        },

        // 10 · Juego: burbujas
        {
            type: 'game',
            game: 'bubbles',
            title: 'Explota las burbujas de amor',
            hint: 'Explota 12 burbujas con corazones… ¡y esquiva las rotas!',
        },
    ],

    FINAL_TITLE: 'Test completado, mi BUBU',
    FINAL_HIGH: 'Nivel desbloqueado: experta en nosotros',
    FINAL_LOW: 'El resultado real: me conoces con el corazón',
    FINAL_MESSAGES: [
        'Cada respuesta correcta era obvia: la respuesta siempre eres tú.',
        'Tu deseo te está esperando.',
    ],
    FINAL_BUTTON: 'Ver mi deseo',

    /* Celebración del deseo (al terminar el test): escribe y envía por correo */
    WISH_TITLE: 'Tu deseo está concedido',
    WISH_TEXT: 'Pide lo que quieras: un día, un viaje, una cena, un capricho cualquiera. Yo te lo cumplo. Esa es la promesa de estos 500 días.',
    WISH_PROMPT: 'Escribe tu deseo',
    WISH_PLACEHOLDER: 'Pide lo que quieras… yo me encargo de que se cumpla',
    WISH_SEND: 'Enviar mi deseo',
    WISH_EMPTY_HINT: 'Escribe tu deseo primero, mi amor',
    WISH_SENT_TITLE: '¡Deseo enviado!',
    WISH_SENT_TEXT: 'Tu deseo ya está en mi correo. Lo leeré muy pronto, mi amor.',
    WISH_LATER_TEXT: '¿Ya sabes qué pedir? Escribe tu deseo y envíamelo cuando quieras.',
    WISH_BUTTON: 'Volver a nuestra página',
    WISH_MAIL_SUBJECT: 'Mi deseo de los 500 días',
    WISH_MAIL_FOOTER: '— Enviado con amor desde nuestra página.',
};
