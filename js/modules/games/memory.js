/* ============================================================
   GAME: MEMORY — Encuentra las parejas de la pareja 💕
   Cartas con NUESTRAS FOTOS (o emojis, según `pairs`): toca dos;
   si coinciden quedan reveladas. Al completar todas avisa con
   onWin(). Sin límite de tiempo: es imposible perder.
   ============================================================ */

import { shuffle } from '../../utils.js';

const IMG_RE = /\.(jpe?g|png|webp|gif)$/i;

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount   contenedor del juego
 * @param {Object}   opts.config     pregunta del quiz (puede traer `pairs`)
 * @param {Function} opts.onWin      callback al completar
 * @returns {{ destroy: () => void }}
 */
export function createMemoryGame({ mount, config, onWin }) {
    const pairs = config.pairs ?? ['💖', '🧸', '🎵', '🌹', '📸', '✨'];
    const deck = shuffle([...pairs, ...pairs]);

    const faceHTML = (value) => IMG_RE.test(value)
        ? `<img class="gm-memory__img" src="${value}" alt="" loading="eager" decoding="async">`
        : value;

    mount.innerHTML = `
        <div class="gm gm-memory">
            <p class="gm-memory__moves">Intentos: <strong>0</strong></p>
            <div class="gm-memory__grid">
                ${deck.map((value) => `
                    <button type="button" class="gm-memory__card" data-value="${value}" aria-label="Carta oculta">
                        <span class="gm-memory__inner">
                            <span class="gm-memory__back" aria-hidden="true">🎁</span>
                            <span class="gm-memory__face" aria-hidden="true">${faceHTML(value)}</span>
                        </span>
                    </button>`).join('')}
            </div>
        </div>
    `;

    const movesEl = mount.querySelector('.gm-memory__moves strong');
    const cards = [...mount.querySelectorAll('.gm-memory__card')];

    let first = null;
    let lock = false;
    let matched = 0;
    let moves = 0;

    cards.forEach((card) => card.addEventListener('click', () => {
        if (lock || card.classList.contains('is-matched') || card === first) return;

        card.classList.add('is-open');
        const value = card.dataset.value;
        card.setAttribute('aria-label', IMG_RE.test(value) ? 'Foto nuestra revelada' : `Carta: ${value}`);

        if (!first) {
            first = card;
            return;
        }

        moves += 1;
        movesEl.textContent = String(moves);
        const [a, b] = [first, card];
        first = null;
        lock = true;

        if (a.dataset.value === b.dataset.value) {
            setTimeout(() => {
                a.classList.add('is-matched');
                b.classList.add('is-matched');
                a.classList.remove('is-open'); // .is-matched la mantiene girada
                b.classList.remove('is-open');
                lock = false;
                matched += 1;
                if (matched === pairs.length) setTimeout(onWin, 550);
            }, 380);
        } else {
            setTimeout(() => {
                a.classList.remove('is-open');
                b.classList.remove('is-open');
                a.setAttribute('aria-label', 'Carta oculta');
                b.setAttribute('aria-label', 'Carta oculta');
                lock = false;
            }, 820);
        }
    }));

    return {
        destroy() { /* sin temporizadores: el DOM se descarta con la pregunta */ },
    };
}
