/* ============================================================
   CALENDAR — Calendario mensual navegable con días especiales.
   Se construye dentro del nodo `mount` que le pasa main.js.
   Cuando se pulsa un día con recuerdo, AVISA vía el callback
   `onDaySelect(día, fecha)` — no sabe quién lo escucha ni qué
   se muestra (eso lo hace el modal). Completamente desacoplado.
   ============================================================ */

import { WEEKDAY_LABELS, daysInMonth, firstWeekdayOffset, formatLongDate, formatMonthTitle, toISOKey } from '../utils.js';

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount       contenedor donde se monta el calendario
 * @param {{year:number, month:number}} opts.firstMonth  primer mes navegable
 * @param {{year:number, month:number}} opts.lastMonth   último mes navegable
 * @param {{year:number, month:number}} [opts.initialMonth] mes mostrado al abrir
 * @param {Array}    opts.specialDays   lista de recuerdos (js/config.js)
 * @param {Function} opts.onDaySelect   callback (recuerdo, Date) al pulsar un día
 * @returns {{ goToMonth: (y:number, m:number) => void }}
 */
export function createCalendar({ mount, firstMonth, lastMonth, initialMonth, specialDays, onDaySelect }) {
    const memoriesByDate = new Map(specialDays.map((day) => [day.date, day]));
    const todayKey = toISOKey(new Date());

    const state = {
        year: initialMonth?.year ?? firstMonth.year,
        month: initialMonth?.month ?? firstMonth.month,
    };

    const monthIndex = ({ year, month }) => year * 12 + (month - 1);
    const minIndex = monthIndex(firstMonth);
    const maxIndex = monthIndex(lastMonth);

    /* ---------- Esqueleto ---------- */
    mount.innerHTML = `
        <div class="cal">
            <div class="cal__bar">
                <button type="button" class="cal__nav" data-nav="-1" aria-label="Mes anterior">‹</button>
                <h3 class="cal__title" aria-live="polite"></h3>
                <button type="button" class="cal__nav" data-nav="1" aria-label="Mes siguiente">›</button>
            </div>
            <div class="cal__weekdays" aria-hidden="true">
                ${WEEKDAY_LABELS.map((d) => `<span class="cal__weekday">${d}</span>`).join('')}
            </div>
            <div class="cal__grid"></div>
            <div class="cal__actions">
                <button type="button" class="cal__today">Ir a hoy</button>
            </div>
        </div>
    `;

    const titleEl = mount.querySelector('.cal__title');
    const gridEl = mount.querySelector('.cal__grid');
    const [prevBtn, nextBtn] = mount.querySelectorAll('.cal__nav');
    const todayBtn = mount.querySelector('.cal__today');

    /* ---------- Render de un mes ---------- */
    function render() {
        titleEl.textContent = formatMonthTitle(state.year, state.month);

        const currentIndex = monthIndex(state);
        prevBtn.disabled = currentIndex <= minIndex;
        nextBtn.disabled = currentIndex >= maxIndex;
        todayBtn.disabled = currentIndex === monthIndex({ year: new Date().getFullYear(), month: new Date().getMonth() + 1 });

        gridEl.innerHTML = '';

        // Huecos vacíos antes del día 1 (semana empieza en lunes)
        for (let i = 0; i < firstWeekdayOffset(state.year, state.month); i += 1) {
            const empty = document.createElement('span');
            empty.className = 'cal__day cal__day--out';
            gridEl.appendChild(empty);
        }

        // Un nodo por día del mes
        for (let d = 1; d <= daysInMonth(state.year, state.month); d += 1) {
            const date = new Date(state.year, state.month - 1, d);
            const key = toISOKey(date);
            const memory = memoriesByDate.get(key);

            if (memory) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'cal__day cal__day--memory';
                if (key === todayKey) btn.classList.add('cal__day--today');
                btn.setAttribute('aria-label', `Ver recuerdo del ${formatLongDate(date)}`);
                // Días con foto: la miniatura llena la casilla. Sin foto: corazón clásico.
                btn.innerHTML = memory.thumb
                    ? `<img class="cal__thumb" src="${memory.thumb}" alt="" loading="lazy" decoding="async">
                       <span class="cal__daynum">${d}</span>
                       <span class="cal__heart cal__heart--onphoto" aria-hidden="true">♥</span>`
                    : `${d}<span class="cal__heart" aria-hidden="true">♥</span>`;
                btn.addEventListener('click', () => onDaySelect(memory, date));
                gridEl.appendChild(btn);
            } else {
                const cell = document.createElement('span');
                cell.className = 'cal__day';
                if (key === todayKey) cell.classList.add('cal__day--today');
                cell.textContent = d;
                gridEl.appendChild(cell);
            }
        }
    }

    /* ---------- Navegación ---------- */
    function goToMonth(year, month) {
        const index = monthIndex({ year, month });
        const clamped = Math.min(Math.max(index, minIndex), maxIndex);
        state.year = Math.floor(clamped / 12);
        state.month = (clamped % 12) + 1;
        render();
    }

    function shift(delta) {
        goToMonth(state.year, state.month + delta);
    }

    mount.querySelector('.cal__bar').addEventListener('click', (event) => {
        const btn = event.target.closest('[data-nav]');
        if (btn && !btn.disabled) shift(Number(btn.dataset.nav));
    });

    todayBtn.addEventListener('click', () => {
        const now = new Date();
        goToMonth(now.getFullYear(), now.getMonth() + 1);
    });

    render();

    return { goToMonth };
}
