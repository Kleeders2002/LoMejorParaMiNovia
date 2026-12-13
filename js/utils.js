/* ============================================================
   UTILS — Funciones puras de fecha y formato.
   Sin acceso al DOM ni estado global: reutilizables y testeables.
   ============================================================ */

export const MONTH_NAMES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/** Semana que empieza en lunes. */
export const WEEKDAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

/** Convierte 'YYYY-MM-DD' a Date en hora local.
 *  (new Date('YYYY-MM-DD') usaría UTC y desfazaría un día en Venezuela.) */
export function parseISODate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
}

/** Date → 'YYYY-MM-DD' en hora local (clave de búsqueda de recuerdos). */
export function toISOKey(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Días de un mes (month 1-12). */
export function daysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}

/** Índice del día de la semana del día 1 del mes, con lunes = 0. */
export function firstWeekdayOffset(year, month) {
    return (new Date(year, month - 1, 1).getDay() + 6) % 7;
}

/** '4 de agosto de 2025' */
export function formatLongDate(date) {
    return `${date.getDate()} de ${MONTH_NAMES[date.getMonth()]} de ${date.getFullYear()}`;
}

/** 'Agosto 2025' */
export function formatMonthTitle(year, month) {
    const name = MONTH_NAMES[month - 1];
    return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${year}`;
}

/** Descompone una duración en días / horas / minutos / segundos. */
export function breakdownDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    return {
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
    };
}

/** Rellena con ceros: 7 → '07' */
export function pad2(n) {
    return String(n).padStart(2, '0');
}

/** ¿El usuario prefiere menos animaciones? */
export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ---------- Aleatoriedad y pausas (para el regalo de los 500 días) ---------- */

/** Flotante aleatorio en [min, max). */
export function rand(min, max) {
    return min + Math.random() * (max - min);
}

/** Entero aleatorio en [min, max] (incluido el extremo). */
export function randInt(min, max) {
    return Math.floor(rand(min, max + 1));
}

/** Un elemento al azar de la lista. */
export function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}

/** Copia de la lista con sus elementos barajados (Fisher-Yates). */
export function shuffle(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i -= 1) {
        const j = randInt(0, i);
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

/** Espera `ms` milisegundos (para secuencias con await). */
export function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ---------- localStorage tolerante (Safari privado lanza excepciones) ---------- */

export function loadFlag(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

export function saveFlag(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        /* modo privado: sin persistencia, el regalo igual funciona */
    }
}

export function clearFlag(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        /* nada que borrar en modo privado */
    }
}
