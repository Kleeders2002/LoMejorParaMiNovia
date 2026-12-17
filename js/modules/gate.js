/* ============================================================
   GATE — Cortina del regalo: cubre la página hasta el 17-dic.
   Dos modos según la hora del día del regalo:
     · MANTENIMIENTO (antes de las 11:00): osito trabajando.
     · CUENTA REGRESIVA (11:00 → 12:00): tiempo restante grande.
   Al llegar la hora de apertura avisa vía onUnlock() — no sabe
   qué viene después (eso lo hace main.js).
   `opts.getNow` permite inyectar la hora (ensayo con ?at=…);
   por defecto usa la hora real del dispositivo.
   ============================================================ */

import { rand, randInt } from '../utils.js';

const CHECK_EVERY_MS = 15000;   // mantenimiento
const TICK_EVERY_MS = 1000;     // cuenta regresiva

/**
 * Construye un Date local a partir de { year, month, day, hour?, minute? }.
 */
export function buildLocalDate({ year, month, day, hour = 0, minute = 0 }) {
    return new Date(year, month - 1, day, hour, minute, 0, 0);
}

/** Fase actual: 'maintenance' | 'countdown' (según config y la hora). */
export function gatePhase(config, now) {
    const unlock = buildLocalDate(config.UNLOCK_DATE);
    const from = buildLocalDate({ ...config.UNLOCK_DATE, hour: config.COUNTDOWN_FROM.hour, minute: config.COUNTDOWN_FROM.minute });
    if (now >= unlock) return 'unlocked';
    if (now >= from) return 'countdown';
    return 'maintenance';
}

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root     contenedor fijo vacío (#gate-root)
 * @param {Object}   opts.config      sección GATE de js/config.js
 * @param {Function} opts.onUnlock    callback al llegar la hora
 * @param {Function} [opts.getNow]    hora actual (por defecto, real)
 * @returns {{ destroy: () => void }}
 */
export function createGate({ root, config, onUnlock, getNow = () => new Date() }) {
    let mode = null;
    let unlocked = false;
    let timers = [];

    function clearTimers() {
        timers.forEach((t) => clearInterval(t));
        timers = [];
    }

    /* ---------- Pantalla de mantenimiento ---------- */

    function renderMaintenance() {
        mode = 'maintenance';
        root.innerHTML = `
            <div class="gate__card glass-card">
                <div class="gate__scene" aria-hidden="true">
                    <span class="gate__spark gate__spark--1">✨</span>
                    <span class="gate__spark gate__spark--2">✨</span>
                    <span class="gate__spark gate__spark--3">🛠️</span>
                    <span class="gate__bear">🧸</span>
                    <span class="gate__laptop">💻</span>
                </div>
                <span class="gate__badge">Modo osito desarrollador</span>
                <h1 class="gate__title">${config.TITLE}</h1>
                <p class="gate__sub">${config.SUBTITLE}</p>
                <div class="gate__console" aria-hidden="true">
                    <p class="gate__console-label">$ ${config.CONSOLE_LABEL}</p>
                    <p class="gate__status"></p>
                    <div class="gate__bar"><span class="gate__bar-fill"></span></div>
                    <p class="gate__pct">0%</p>
                </div>
                <p class="gate__footnote">${config.FOOTNOTE}</p>
            </div>
        `;

        const statusEl = root.querySelector('.gate__status');
        const barEl = root.querySelector('.gate__bar-fill');
        const pctEl = root.querySelector('.gate__pct');

        let statusIndex = randInt(0, config.STATUS_MESSAGES.length - 1);
        const writeStatus = () => {
            statusEl.textContent = config.STATUS_MESSAGES[statusIndex % config.STATUS_MESSAGES.length];
            statusIndex += 1;
        };
        writeStatus();
        timers.push(setInterval(writeStatus, 2400));

        let progress = rand(8, 16);
        timers.push(setInterval(() => {
            // Se acerca despacito al 99%… y a veces retrocede. El osito es perfeccionista.
            progress = Math.min(99.4, progress + rand(0.15, 0.9) - (Math.random() < 0.12 ? 1.6 : 0));
            if (progress < 0) progress = rand(1, 4);
            barEl.style.width = `${progress}%`;
            pctEl.textContent = `${Math.floor(progress)}%`;
        }, 380));

        // Cuando llegue la hora, la consola se convierte en cuenta regresiva.
        timers.push(setInterval(check, CHECK_EVERY_MS));
    }

    /* ---------- Pantalla de cuenta regresiva (11:00 → 12:00) ---------- */

    function renderCountdown() {
        mode = 'countdown';
        root.innerHTML = `
            <div class="gate__card glass-card gate__card--count">
                <span class="gate__badge gate__badge--gold">${config.COUNTDOWN_BADGE}</span>
                <h1 class="gate__title">${config.COUNTDOWN_TITLE}</h1>
                <p class="gate__sub">${config.COUNTDOWN_SUB}</p>
                <div class="gate__count" role="timer" aria-label="Tiempo restante">
                    <div class="gate__count-cell"><span class="gate__count-num" data-u="h">--</span><span class="gate__count-unit">${config.COUNTDOWN_UNITS[0]}</span></div>
                    <span class="gate__count-sep" aria-hidden="true">:</span>
                    <div class="gate__count-cell"><span class="gate__count-num" data-u="m">--</span><span class="gate__count-unit">${config.COUNTDOWN_UNITS[1]}</span></div>
                    <span class="gate__count-sep" aria-hidden="true">:</span>
                    <div class="gate__count-cell"><span class="gate__count-num" data-u="s">--</span><span class="gate__count-unit">${config.COUNTDOWN_UNITS[2]}</span></div>
                </div>
                <p class="gate__count-label">${config.COUNTDOWN_LABEL}</p>
                <p class="gate__footnote">${config.COUNTDOWN_FOOTNOTE}</p>
            </div>
        `;

        const hEl = root.querySelector('[data-u="h"]');
        const mEl = root.querySelector('[data-u="m"]');
        const sEl = root.querySelector('[data-u="s"]');
        const unlock = buildLocalDate(config.UNLOCK_DATE);

        const tick = () => {
            const left = Math.max(0, unlock.getTime() - getNow().getTime());
            const total = Math.floor(left / 1000);
            hEl.textContent = String(Math.floor(total / 3600)).padStart(2, '0');
            mEl.textContent = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
            sEl.textContent = String(total % 60).padStart(2, '0');
            // Cada segundo también vigila la hora de apertura: si la pestaña
            // quedó abierta desde las 11:00, la página se abre sola a las 12:00.
            check();
        };
        tick();
        timers.push(setInterval(tick, TICK_EVERY_MS));
    }

    /* ---------- Ciclo de vida ---------- */

    function check() {
        if (unlocked) return;
        const phase = gatePhase(config, getNow());
        if (phase === 'unlocked') {
            unlocked = true;
            clearTimers();
            document.removeEventListener('visibilitychange', check);
            root.classList.add('is-leaving');
            setTimeout(() => {
                root.hidden = true;
                onUnlock();
            }, 700);
        } else if (phase !== mode) {
            // 11:00: la pantalla de mantenimiento se convierte en cuenta regresiva
            clearTimers();
            phase === 'countdown' ? renderCountdown() : renderMaintenance();
        }
    }

    root.hidden = false;
    const initial = gatePhase(config, getNow());
    initial === 'countdown' ? renderCountdown() : renderMaintenance();
    if (initial !== 'unlocked') {
        document.addEventListener('visibilitychange', check);
    }

    return {
        destroy() {
            clearTimers();
            document.removeEventListener('visibilitychange', check);
        },
    };
}
