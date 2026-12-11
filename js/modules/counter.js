/* ============================================================
   COUNTER — Contador grande de días juntos.
   Solo calcula y pinta en los nodos que le inyecta main.js.
   No sabe de dónde viene la fecha ni qué más hay en la página.
   ============================================================ */

import { breakdownDuration, pad2 } from '../utils.js';

/**
 * @param {Object}   refs
 * @param {Date}     refs.sinceDate fecha de inicio de la relación
 * @param {HTMLElement} refs.daysEl  nodo del número grande de días
 * @param {HTMLElement} refs.clockEl nodo del reloj h/m/s en vivo
 * @returns {() => void} función para detener el contador
 */
export function initCounter({ sinceDate, daysEl, clockEl }) {
    const tick = () => {
        const { days, hours, minutes, seconds } = breakdownDuration(Date.now() - sinceDate.getTime());
        daysEl.textContent = days.toLocaleString('es');
        clockEl.textContent = `${pad2(hours)} h ${pad2(minutes)} m ${pad2(seconds)} s`;
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
}
