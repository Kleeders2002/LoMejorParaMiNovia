/* ============================================================
   MAIN — Punto de entrada.
   Único lugar donde se conectan config ↔ módulos ↔ DOM.
   Los módulos no se conocen entre sí: aquí se inyectan sus
   dependencias (composición). Para cambiar comportamiento,
   casi siempre basta con editar js/config.js.
   ============================================================ */

import { START_DATE, CALENDAR_RANGE, INITIAL_MONTH, SPECIAL_DAYS } from './config.js';
import { formatLongDate } from './utils.js';
import { initParticles } from './modules/particles.js';
import { initCounter } from './modules/counter.js';
import { createCalendar } from './modules/calendar.js';
import { createMemoryModal } from './modules/memoryModal.js';

const $ = (selector) => document.querySelector(selector);

function boot() {
    // 1. Partículas de fondo
    initParticles(document.getElementById('particles'));

    // 2. Contador grande de días juntos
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

boot();
