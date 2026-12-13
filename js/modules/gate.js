/* ============================================================
   GATE — Pantalla de "mantenimiento" antes del día del regalo.
   Muestra al osito trabajando y revisa cada 30 s (y al volver a
   la pestaña) si ya llegó UNLOCK_DATE. Cuando llega, avisa vía
   onUnlock() — no sabe qué viene después (eso lo hace main.js).
   ============================================================ */

import { rand, randInt } from '../utils.js';

/** Cada cuánto se revisa si ya es el día del regalo. */
const CHECK_EVERY_MS = 30000;

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root    contenedor fijo vacío (#gate-root)
 * @param {Object}   opts.config     sección GATE de js/config.js
 * @param {Function} opts.onUnlock   callback al llegar la fecha
 * @returns {{ destroy: () => void }}
 */
export function createGate({ root, config, onUnlock }) {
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
    root.hidden = false;

    const statusEl = root.querySelector('.gate__status');
    const barEl = root.querySelector('.gate__bar-fill');
    const pctEl = root.querySelector('.gate__pct');

    /* ---------- Consola falsa: mensajes + progreso que nunca termina ---------- */

    let statusIndex = randInt(0, config.STATUS_MESSAGES.length - 1);
    const writeStatus = () => {
        statusEl.textContent = config.STATUS_MESSAGES[statusIndex % config.STATUS_MESSAGES.length];
        statusIndex += 1;
    };
    writeStatus();
    const statusTimer = setInterval(writeStatus, 2400);

    let progress = rand(8, 16);
    const progressTimer = setInterval(() => {
        // Se acerca despacito al 99%… y a veces retrocede. El osito es perfeccionista.
        progress = Math.min(99.4, progress + rand(0.15, 0.9) - (Math.random() < 0.12 ? 1.6 : 0));
        if (progress < 0) progress = rand(1, 4);
        barEl.style.width = `${progress}%`;
        pctEl.textContent = `${Math.floor(progress)}%`;
    }, 380);

    /* ---------- ¿Ya es el día del regalo? ---------- */

    function isUnlockTime() {
        const { year, month, day } = config.UNLOCK_DATE;
        return Date.now() >= new Date(year, month - 1, day).getTime();
    }

    let unlocked = false;
    function checkUnlock() {
        if (unlocked || !isUnlockTime()) return;
        unlocked = true;
        destroy();
        root.classList.add('is-leaving');
        setTimeout(() => {
            root.hidden = true;
            onUnlock();
        }, 700);
    }

    const unlockTimer = setInterval(checkUnlock, CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', checkUnlock);

    function destroy() {
        clearInterval(statusTimer);
        clearInterval(progressTimer);
        clearInterval(unlockTimer);
        document.removeEventListener('visibilitychange', checkUnlock);
    }

    return { destroy };
}
