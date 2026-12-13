/* ============================================================
   MAIN — Punto de entrada y director de orquesta del regalo.
   Controla el flujo completo de los 500 días:
     1. MANTENIMIENTO (hasta el 17-dic-2026) → js/modules/gate.js
     2. TEST DE 10 PREGUNTAS (5 + 5 juegos)  → js/modules/quiz.js
     3. FIESTA DE LOS 500 DÍAS               → js/modules/reveal.js
     4. LA PÁGINA (contador, calendario, canción) — como siempre.
   La página permanece oculta (css/layout.css) hasta el paso 4.
   Una vez completado el test en un navegador, ese dispositivo va
   directo a la página para siempre (localStorage).
   Si algo falla tras la fecha del regalo, se revela la página de
   todos modos: el regalo nunca puede quedarse en negro.
   ⚠️ ?preview → modo ensayo para TI, osito: el test ya, sin esperar
      al 17 (también guarda que lo completaste en ese navegador).
   ⚠️ ?reset   → borra esa memoria y repite todo desde cero.
   ⚠️ NUNCA abras ?preview en el navegador de ELLA: marcaría el
      regalo como visto y se saltaría la sorpresa.
   ============================================================ */

import {
    START_DATE,
    CALENDAR_RANGE,
    INITIAL_MONTH,
    SPECIAL_DAYS,
    GATE,
    QUIZ,
    STORAGE_PREFIX,
} from './config.js';
import { formatLongDate, loadFlag, saveFlag, clearFlag } from './utils.js';
import { initParticles } from './modules/particles.js';
import { initCounter } from './modules/counter.js';
import { createCalendar } from './modules/calendar.js';
import { createMemoryModal } from './modules/memoryModal.js';
import { createGate } from './modules/gate.js';
import { createQuiz } from './modules/quiz.js';
import { createReveal } from './modules/reveal.js';

const $ = (selector) => document.querySelector(selector);
const body = document.body;

const KEY_DONE = `${STORAGE_PREFIX}.done`;
const KEY_SCORE = `${STORAGE_PREFIX}.score`;
const KEY_PROGRESS = `${STORAGE_PREFIX}.progress`;

/* ---------- ¿Ya llegó el 17 de diciembre a las 00:00 (hora local)? ---------- */

function isUnlockedNow() {
    const { year, month, day } = GATE.UNLOCK_DATE;
    return Date.now() >= new Date(year, month - 1, day).getTime();
}

/* ---------- Paso 4: la página de siempre, viva ---------- */

let pageStarted = false;

function startPage() {
    if (pageStarted) return;
    pageStarted = true;

    // 1. Partículas de fondo
    initParticles(document.getElementById('particles'));

    // 2. Contador grande de días juntos (¡el día 500 marcará 500 solo!)
    const since = new Date(START_DATE.year, START_DATE.month - 1, START_DATE.day);
    initCounter({
        sinceDate: since,
        daysEl: $('#counter-days'),
        clockEl: $('#counter-clock'),
    });
    $('#counter-since').textContent = `desde el ${formatLongDate(since)}`;

    // 3. Modal de recuerdos (el calendario lo abre; ninguno conoce al otro)
    const modal = createMemoryModal($('#memory-modal'));

    // 4. Calendario de recuerdos
    createCalendar({
        mount: $('#calendar-root'),
        firstMonth: CALENDAR_RANGE.firstMonth,
        lastMonth: CALENDAR_RANGE.lastMonth,
        initialMonth: INITIAL_MONTH,
        specialDays: SPECIAL_DAYS,
        onDaySelect: modal.open,
    });
}

/* ---------- Nuestra canción: fade-in al abrir el regalo ---------- */

function playOurSong() {
    const audio = document.querySelector('.song__player audio');
    if (!audio) return;
    audio.volume = 0;
    audio.play().then(() => {
        const fade = setInterval(() => {
            audio.volume = Math.min(0.45, audio.volume + 0.03);
            if (audio.volume >= 0.45) clearInterval(fade);
        }, 120);
    }).catch(() => {
        /* el navegador no quiso: siempre puede darle play en la sección de la canción */
        audio.volume = 1;
    });
}

/* ---------- Pasos del flujo ---------- */

function startQuiz({ persist }) {
    body.dataset.app = 'quiz';
    createQuiz({
        root: $('#quiz-root'),
        config: QUIZ,
        storagePrefix: STORAGE_PREFIX,
        persist,
        onComplete: (score) => {
            if (persist) {
                saveFlag(KEY_DONE, '1');
                saveFlag(KEY_SCORE, String(score));
            }
            // El overlay del quiz debe retirarse: si no, se queda encima
            // de la página capturando todos los toques.
            const quizRoot = $('#quiz-root');
            quizRoot.classList.add('is-leaving');
            setTimeout(() => {
                quizRoot.hidden = true;
                quizRoot.classList.remove('is-leaving');
            }, 700);
            revealPage({ celebrate: true });
        },
    }).begin();
}

function revealPage({ celebrate }) {
    body.dataset.app = 'revealed';
    startPage();
    if (!celebrate) return;
    createReveal({ root: $('#reveal-root'), config: QUIZ, onFinish: playOurSong }).show();
}

/* ---------- Arranque ---------- */

function boot() {
    const params = new URLSearchParams(location.search);

    // ?reset: borra la memoria del test y lo repite desde cero
    if (params.has('reset')) {
        [KEY_DONE, KEY_SCORE, KEY_PROGRESS].forEach(clearFlag);
    }

    // ?preview: modo ensayo — el test ya, sin esperar al 17
    if (params.has('preview')) {
        if (loadFlag(KEY_DONE) === '1') revealPage({ celebrate: false });
        else startQuiz({ persist: true });
        return;
    }

    // Ya completó el test en este dispositivo: directo a su página, sin repetir
    if (loadFlag(KEY_DONE) === '1') {
        revealPage({ celebrate: false });
        return;
    }

    // Antes del día 500: pantalla de mantenimiento
    if (!isUnlockedNow()) {
        body.dataset.app = 'gate';
        try {
            createGate({ root: $('#gate-root'), config: GATE, onUnlock: () => startQuiz({ persist: true }) });
        } catch (err) {
            console.error(err);
            // Respaldo sin adornos: texto simple + recarga al llegar la fecha
            const gateRoot = $('#gate-root');
            gateRoot.innerHTML = `
                <div class="gate__card glass-card">
                    <h1 class="gate__title">${GATE.TITLE}</h1>
                    <p class="gate__sub">${GATE.SUBTITLE}</p>
                </div>`;
            gateRoot.hidden = false;
            setInterval(() => { if (isUnlockedNow()) location.reload(); }, 30000);
        }
        return;
    }

    // El día 500 (o después): ¡test!
    startQuiz({ persist: true });
}

try {
    boot();
} catch (err) {
    console.error(err);
    // Solo revelamos la página si ya es el día del regalo:
    // antes de esa fecha, el misterio se queda a salvo.
    if (isUnlockedNow()) revealPage({ celebrate: false });
}
