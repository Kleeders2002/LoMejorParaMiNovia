/* ============================================================
   REVEAL — Fiesta de los 500 días justo antes de abrir la página.
   Lluvia de corazones + botón que revela el regalo (y enciende
   nuestra canción vía onFinish). No conoce al quiz ni a la página.
   ============================================================ */

import { pick, rand } from '../utils.js';

const RAIN_EMOJIS = ['💖', '💘', '💕', '❤️', '💝', '💞'];
const RAIN_COUNT = 60;

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root    contenedor fijo vacío (#reveal-root)
 * @param {Object}   opts.config     sección QUIZ de js/config.js (REVEAL_*)
 * @param {Function} opts.onFinish   callback al pulsar el botón
 * @returns {{ show: () => void }}
 */
export function createReveal({ root, config, onFinish }) {
    let finished = false;

    function show() {
        const rain = Array.from({ length: RAIN_COUNT }, () => {
            const style = `left:${rand(0, 98)}%;font-size:${rand(16, 34)}px;animation-delay:${rand(0, 2.5)}s;animation-duration:${rand(3.5, 7)}s`;
            return `<span class="reveal__drop" style="${style}" aria-hidden="true">${pick(RAIN_EMOJIS)}</span>`;
        }).join('');

        root.innerHTML = `
            <div class="reveal__rain">${rain}</div>
            <div class="reveal__card">
                <h2 class="reveal__title">${config.REVEAL_TITLE}</h2>
                <p class="reveal__sub">${config.REVEAL_SUB}</p>
                <button type="button" class="reveal__cta">${config.REVEAL_BUTTON}</button>
            </div>
        `;
        root.hidden = false;

        root.querySelector('.reveal__cta').addEventListener('click', () => {
            if (finished) return;
            finished = true;
            root.classList.add('is-leaving');
            setTimeout(() => { root.hidden = true; }, 800);
            onFinish();
        });
    }

    return { show };
}
