/* ============================================================
   GAME: IMPOSTOR — Encuentra al osito impostor.
   Una cuadrícula de ositos idénticos esconde uno ligeramente
   distinto. 3 rondas que crecen (3x3 → 4x4 → 5x5). Equivocarse
   no penaliza: solo un empujoncito con amor.
   ============================================================ */

import { randInt } from '../../utils.js';

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount   contenedor del juego
 * @param {Object}   opts.config     pregunta del quiz (puede traer base/impostor/rounds)
 * @param {Function} opts.onWin      callback al completar
 * @returns {{ destroy: () => void }}
 */
export function createImpostorGame({ mount, config, onWin }) {
    const base = config.base ?? '🧸';
    const impostor = config.impostor ?? '🐻';
    const rounds = config.rounds ?? [3, 4, 5]; // lado de cada cuadrícula

    mount.innerHTML = `
        <div class="gm gm-impostor">
            <p class="gm__status"><strong class="gm-impostor__round">Ronda 1</strong> <span class="gm-impostor__hinttext">· uno no es como los demás</span></p>
            <div class="gm-impostor__grid"></div>
            <p class="gm-impostor__msg" role="status">Encuentra al impostor 👀</p>
        </div>
    `;

    const gridEl = mount.querySelector('.gm-impostor__grid');
    const roundEl = mount.querySelector('.gm-impostor__round');
    const msgEl = mount.querySelector('.gm-impostor__msg');

    let round = 0;
    let alive = true;

    function build() {
        const side = rounds[round];
        const total = side * side;
        const impostorIndex = randInt(0, total - 1);

        gridEl.style.setProperty('--cols', String(side));
        gridEl.style.fontSize = `${(2.6 - (side - 3) * 0.4).toFixed(2)}rem`; // ositos más pequeños en rondas grandes
        gridEl.innerHTML = Array.from({ length: total }, (_, i) =>
            `<button type="button" class="gm-impostor__cell${i === impostorIndex ? ' is-impostor' : ''}" aria-label="Osito ${i + 1}">${i === impostorIndex ? impostor : base}</button>`).join('');

        roundEl.textContent = `Ronda ${round + 1} de ${rounds.length}`;
        msgEl.textContent = round === 0 ? 'Encuentra al impostor 👀' : '¡Se pone más difícil! 🔍';
    }

    gridEl.addEventListener('pointerdown', (event) => {
        const cell = event.target.closest('.gm-impostor__cell');
        if (!cell || !alive) return;

        if (cell.classList.contains('is-impostor')) {
            cell.classList.add('is-found');
            round += 1;
            if (round >= rounds.length) {
                msgEl.textContent = '¡Nunca se te escapó! 🕵️‍♀️💖';
                setTimeout(() => { if (alive) onWin(); }, 700);
            } else {
                msgEl.textContent = '¡Ese era! Siguiente ronda… 🥰';
                setTimeout(() => { if (alive) build(); }, 650);
            }
        } else {
            cell.classList.add('is-miss');
            msgEl.textContent = 'Ese no es, mi amor 💕';
            setTimeout(() => { if (alive) cell.classList.remove('is-miss'); }, 400);
        }
    });

    build();

    return {
        destroy() {
            alive = false;
        },
    };
}
