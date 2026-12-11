/* ============================================================
   CONFIG — Única fuente de verdad de la página.
   Para personalizar fechas, recuerdos o efectos: edita SOLO este archivo.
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
