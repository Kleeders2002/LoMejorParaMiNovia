/* ============================================================
   CONFIG — Única fuente de verdad de la página.
   Para personalizar fechas, recuerdos, el regalo de los 500
   días o los efectos: edita SOLO este archivo.
   ============================================================ */

/** Fecha en la que comenzó nuestra historia (4 de agosto de 2025).
 *  El contador de días grandes se calcula a partir de aquí. */
export const START_DATE = { year: 2025, month: 8, day: 4 };

/** Rango que cubre el calendario: julio 2025 → diciembre 2026. */
export const CALENDAR_RANGE = {
    firstMonth: { year: 2025, month: 7 },   // julio 2025
    lastMonth:  { year: 2026, month: 12 },  // diciembre 2026
};

/** Mes que se muestra al abrir la página (agosto 2025, "nuestro mes"). */
export const INITIAL_MONTH = { year: 2025, month: 8 };

/** Días especiales del calendario.
 *  - `date`:   'YYYY-MM-DD'
 *  - `title`:  título que se muestra en la ventana del recuerdo
 *  - `note`:   mensaje opcional (se muestra bajo el título)
 *  - `images`: lista de fotos opcional (si hay varias, se navegan con ‹ ›)
 *
 *  → PARA AÑADIR UN DÍA NUEVO, copia esta línea y edítala:
 *    { date: '2026-01-15', title: 'Nuestro día', note: 'Un mensaje…', images: ['foto11.jpg'] },
 */
export const SPECIAL_DAYS = [
    // Los dos días inolvidables de la carta
    {
        date: '2025-08-04',
        title: 'El día que te canté',
        note: 'Cantarte esa canción definitivamente ha sido una de las mejores experiencias que he vivido en mi vida.',
    },
    {
        date: '2025-08-14',
        title: 'Nuestro jueves mágico',
        note: 'Hay cosas que se deben vivir con la persona indicada, y estas definitivamente son unas de esas…',
    },

    // Recuerdos con foto (mapeados por la fecha de cada imagen)
    { date: '2025-07-04', title: 'Un recuerdo de julio', images: ['foto3.jpg'] },
    { date: '2025-07-22', title: 'Un recuerdo de julio', images: ['foto5.jpg'] },
    { date: '2025-07-27', title: 'Un recuerdo de julio', images: ['foto6.jpg'] },
    { date: '2025-08-08', title: 'Un recuerdo de agosto', images: ['foto8.jpg', 'foto10.jpg'] },
];

/** Ritmo de las partículas (milisegundos entre apariciones y vida de cada una). */
export const PARTICLE_SETTINGS = {
    hearts:   { everyMs: 2500, lifetimeMs: 18000 },
    petals:   { everyMs: 1200, lifetimeMs: 15000 },
    notes:    { everyMs: 4000, lifetimeMs: 12000 },
    sparkles: { everyMs: 2000, lifetimeMs: 5000 },
};

/* ============================================================
   🎁 REGALO DE LOS 500 DÍAS (17-dic-2026)
   Flujo: mantenimiento → test de 10 preguntas → fiesta → página.
   Para probar sin esperar: abre con ?preview (marca el test como
   hecho en ese navegador) y con ?reset lo borras y repites.
   ============================================================ */

/** Prefijo de las claves de progreso del test en localStorage. */
export const STORAGE_PREFIX = 'lomejor500';

/** Pantalla de mantenimiento: cubre la página hasta el día del regalo.
 *  Al llegar UNLOCK_DATE (00:00 hora local de ELLA) se abre sola,
 *  aunque tenga la pestaña abierta desde la noche anterior.
 *  17-dic-2026 = día 500 exacto contando desde el 4-ago-2025. */
export const GATE = {
    UNLOCK_DATE: { year: 2026, month: 12, day: 17 },

    TITLE: 'Esta página está en mantenimiento, mi BUBU',
    SUBTITLE: 'Tu osito está trabajando en ella…',
    CONSOLE_LABEL: 'osito-dev · construyendo tu regalo',
    FOOTNOTE: 'Vuelve muy pronto 💕',

    /** Mensajes graciosos que rotan en la consola del osito. */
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
};

/** Test de los 500 días: 10 preguntas intercaladas.
 *  - type:'choice' → pregunta normal (options / correct / aww)
 *  - type:'game'   → mini-juego (game / title / hint)
 *
 *  → EDITA las preguntas normales a tu gusto: `correct` es el
 *    índice (0-3) de la opción buena. Si ella se equivoca igual
 *    continúa: es imposible perder, solo se puede amar más.
 *    Cada juego completado también suma acierto: máximo real, 10/10.
 *  → Los juegos se ajustan por pregunta, p. ej.:
 *      memory:   pairs: ['memoria/foto2.jpg', …] o emojis ['💖','🧸',…]
 *      impostor: base: '🧸', impostor: '🐻', rounds: [3, 4, 5]
 *      meter:    goal: 300 (porcentaje final)
 *      simon:    startLength: 3, endLength: 5
 *      bubbles:  goal: 12, loveChance: 0.74
 *  ⚠️ La pregunta de los "500 días" asume que la juega el 17 de diciembre. */
export const QUIZ = {
    INTRO_TITLE: 'Antes de abrir tu regalo…',
    INTRO_TEXT: 'Un mini test de 10 preguntas sobre nosotros: 5 preguntas y 5 jueguitos. No se puede perder — solo se puede amar más 💕',
    INTRO_BUTTON: '¡Empezar! 💕',

    NEXT_BUTTON: 'Seguir 💕',
    WRONG_PREFIX: 'Jaja, casi… la respuesta era:',
    GAME_WON: '¡Lo lograste, mi amor! 💕',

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
            hint: 'Toca dos cartas: si es la misma foto de nosotros, quedan reveladas. Encuentra las 6 parejas 💕',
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
            hint: 'Uno de estos ositos no es como los demás… tócalo. ¡Son 3 rondas y crecen! 🔍',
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
            hint: 'Toca, toca, toca el corazón hasta desbordarlo 😏',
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
            hint: 'Los corazones brillan en orden… memoriza y repítelo 😌',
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
            hint: 'Explota 12 burbujas con corazones… ¡y esquiva las rotas! 💔',
        },
    ],

    FINAL_TITLE: '¡Test completado, mi BUBU!',
    FINAL_HIGH: '¡Nivel desbloqueado: experta en nosotros! 💘',
    FINAL_LOW: 'El resultado real: me conoces con el corazón ❤️',
    FINAL_MESSAGES: [
        'Cada respuesta correcta era obvia: la respuesta siempre eres tú.',
        'Tu regalo está listo… ¿lista para abrirlo?',
    ],
    FINAL_BUTTON: 'Abrir mi regalo 💝',

    REVEAL_TITLE: '¡Felices 500 días, mi BUBU!',
    REVEAL_SUB: 'Cada uno de estos días me enseñó a amarte más que el anterior. Esto es solo el comienzo de nosotros.',
    REVEAL_BUTTON: 'Ver nuestro regalo 💝',
};
