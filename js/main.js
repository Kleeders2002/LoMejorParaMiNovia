/* ============================================================
   MAIN — Punto de entrada y director de orquesta del regalo.
   Línea de tiempo del 17-dic-2026:
     · Antes de las 11:00 → mantenimiento (gate.js).
     · 11:00 → 12:00      → cuenta regresiva (gate.js).
     · 12:00 en punto     → la página se abre sola, con todo
       dentro: contador, calendario, carta, canción y la sección
       del test que concede un deseo.
   La canción arranca cuando ella entra a la página (si el
   navegador exige un toque, espera su primer toque).
   Una vez completado el test, ese dispositivo va directo a la
   página para siempre (localStorage).
   ⚠️ ?preview → modo ensayo para TI, osito: la página y el test
      ya, sin esperar (marca el test como hecho al completarlo).
   ⚠️ ?reset   → borra esa memoria y repite todo desde cero.
   ⚠️ ?at=2026-12-17T11:30 → ensaya la cuenta regresiva a esa hora.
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
    WISH_EMAIL,
} from './config.js';
import { formatLongDate, loadFlag, saveFlag, clearFlag } from './utils.js';
import { initParticles } from './modules/particles.js';
import { initCounter } from './modules/counter.js';
import { createCalendar } from './modules/calendar.js';
import { createMemoryModal } from './modules/memoryModal.js';
import { createGate, buildLocalDate } from './modules/gate.js';
import { createQuiz } from './modules/quiz.js';
import { createWishCelebration, sendWishByEmail } from './modules/reveal.js';

const $ = (selector) => document.querySelector(selector);
const body = document.body;

const KEY_DONE = `${STORAGE_PREFIX}.done`;
const KEY_SCORE = `${STORAGE_PREFIX}.score`;
const KEY_PROGRESS = `${STORAGE_PREFIX}.progress`;
const KEY_WISH = `${STORAGE_PREFIX}.wish`;
const KEY_WISHSENT = `${STORAGE_PREFIX}.wishsent`;

/* ---------- Hora actual (real, o simulada con ?at= para ensayar) ---------- */

function makeClock(atParam) {
    if (!atParam) return () => new Date();

    // ?at=2026-12-17T11:30 — reloj que avanza 1 s por segundo desde esa hora
    const [datePart, timePart = '00:00:00'] = atParam.split('T');
    const [y, mo, d] = datePart.split('-').map(Number);
    const [h, mi = 0, s = 0] = timePart.split(':').map(Number);
    const start = new Date(y, mo - 1, d, h, mi, s).getTime();
    let ticks = 0;
    setInterval(() => { ticks += 1; }, 1000);
    return () => new Date(start + ticks * 1000);
}

/* ---------- La página de siempre, viva ---------- */

let pageStarted = false;

function startPage() {
    if (pageStarted) return;
    pageStarted = true;

    body.dataset.app = 'revealed';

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

    // 5. Sección del test que concede el deseo
    renderQuizSlot();

    // 6. Nuestra canción, al entrar a la página
    ensureSongStarted();
}

/* ---------- Nuestra canción: fade-in al entrar (con respaldo táctil) ---------- */

let songStarted = false;

function ensureSongStarted() {
    if (songStarted) return;
    const audio = document.querySelector('.song__player audio');
    if (!audio) return;
    songStarted = true;

    audio.volume = 0;
    const fade = () => {
        const timer = setInterval(() => {
            audio.volume = Math.min(0.45, audio.volume + 0.03);
            if (audio.volume >= 0.45) clearInterval(timer);
        }, 120);
    };

    audio.play().then(fade).catch(() => {
        // El navegador pide un toque primero: su primer toque enciende la canción
        const kick = () => {
            document.removeEventListener('pointerdown', kick, true);
            document.removeEventListener('keydown', kick, true);
            audio.play().then(fade).catch(() => { audio.volume = 1; });
        };
        document.addEventListener('pointerdown', kick, true);
        document.addEventListener('keydown', kick, true);
    });
}

/* ---------- Sección del test: promesa del deseo ---------- */

function renderQuizSlot() {
    const slot = $('#quiz-slot-root');
    const done = loadFlag(KEY_DONE) === '1';

    if (done) {
        const score = Number(loadFlag(KEY_SCORE) ?? '0');
        const sent = loadFlag(KEY_WISHSENT) === '1';
        slot.innerHTML = `
            <div class="slot__state">
                <span class="slot__badge slot__badge--done">${QUIZ.SLOT_DONE_BADGE}</span>
                <h3 class="slot__title">${QUIZ.SLOT_DONE_TITLE}</h3>
                <p class="slot__text">${QUIZ.SLOT_DONE_TEXT}</p>
                <p class="slot__score">${QUIZ.SLOT_DONE_SCORE.replace('{score}', String(score))}</p>
                ${sent
                    ? `<p class="slot__wish-ok">${QUIZ.WISH_SENT_TEXT}</p>`
                    : `<div class="slot__wish">
                        <p class="slot__text">${QUIZ.WISH_LATER_TEXT}</p>
                        <textarea class="wish__input" rows="3" placeholder="${QUIZ.WISH_PLACEHOLDER}"></textarea>
                        <p class="wish__hint" hidden>${QUIZ.WISH_EMPTY_HINT}</p>
                        <button type="button" class="wish__send">${QUIZ.WISH_SEND}</button>
                    </div>`}
            </div>
        `;

        if (!sent) {
            const input = slot.querySelector('.wish__input');
            const hint = slot.querySelector('.wish__hint');
            slot.querySelector('.wish__send').addEventListener('click', () => {
                const text = (input.value || '').trim();
                if (!text) {
                    hint.hidden = false;
                    input.focus();
                    return;
                }
                sendWishByEmail({ config: QUIZ, email: WISH_EMAIL, text, score, storagePrefix: STORAGE_PREFIX });
                renderQuizSlot();
            });
        }
        return;
    }

    slot.innerHTML = `
        <div class="slot__state">
            <span class="slot__badge">${QUIZ.SLOT_BADGE}</span>
            <h3 class="slot__title">${QUIZ.SLOT_TITLE}</h3>
            <p class="slot__text">${QUIZ.SLOT_TEXT}</p>
            <button type="button" class="slot__cta">${QUIZ.SLOT_CTA}</button>
        </div>
    `;
    slot.querySelector('.slot__cta').addEventListener('click', () => startQuiz({ persist: true }));
}

function startQuiz({ persist }) {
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
            // El overlay del test debe retirarse: si no, se queda encima
            // de la página capturando todos los toques.
            const quizRoot = $('#quiz-root');
            quizRoot.classList.add('is-leaving');
            setTimeout(() => {
                quizRoot.hidden = true;
                quizRoot.classList.remove('is-leaving');
            }, 700);
            renderQuizSlot();
            createWishCelebration({
                root: $('#reveal-root'),
                config: QUIZ,
                email: WISH_EMAIL,
                storagePrefix: STORAGE_PREFIX,
                score,
                onSent: () => renderQuizSlot(),
            }).show();
        },
    }).begin();
}

/* ---------- Arranque ---------- */

function boot() {
    const params = new URLSearchParams(location.search);
    const getNow = makeClock(params.get('at'));

    // ?reset: borra la memoria del test y lo repite desde cero
    if (params.has('reset')) {
        [KEY_DONE, KEY_SCORE, KEY_PROGRESS].forEach(clearFlag);
    }

    // ?preview: modo ensayo — la página y el test ya, sin esperar
    if (params.has('preview')) {
        startPage();
        return;
    }

    // Ya completó el test en este dispositivo: directo a su página, sin repetir
    if (loadFlag(KEY_DONE) === '1') {
        startPage();
        return;
    }

    // Aún no es mediodía del día del regalo: cortina (mantenimiento o cuenta regresiva)
    if (getNow().getTime() < buildLocalDate(GATE.UNLOCK_DATE).getTime()) {
        body.dataset.app = 'gate';
        try {
            createGate({
                root: $('#gate-root'),
                config: GATE,
                onUnlock: () => startPage(),
                getNow,
            });
        } catch (err) {
            console.error(err);
            // Respaldo sin adornos: texto simple + recarga al llegar la hora
            const gateRoot = $('#gate-root');
            gateRoot.innerHTML = `
                <div class="gate__card glass-card">
                    <h1 class="gate__title">${GATE.TITLE}</h1>
                    <p class="gate__sub">${GATE.SUBTITLE}</p>
                </div>`;
            gateRoot.hidden = false;
            setInterval(() => {
                if (getNow().getTime() >= buildLocalDate(GATE.UNLOCK_DATE).getTime()) location.reload();
            }, 30000);
        }
        return;
    }

    // Mediodía del día 500 (o después): ¡página abierta!
    startPage();
}

try {
    boot();
} catch (err) {
    console.error(err);
    // Solo revelamos la página si ya llegó la hora del regalo:
    // antes de esa hora, el misterio se queda a salvo.
    if (Date.now() >= buildLocalDate(GATE.UNLOCK_DATE).getTime()) startPage();
}
