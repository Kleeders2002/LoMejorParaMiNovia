/* ============================================================
   WISH — Celebración al completar el test: el deseo concedido.
   Destellos dorados + tarjeta con la promesa. No conoce al quiz
   ni a la página; solo muestra la sección WISH_* de config.
   (El archivo mantiene el nombre reveal.js por historia del
   proyecto: antes era la fiesta que revelaba la página.)
   ============================================================ */

import { rand } from '../utils.js';

const SPARK_COUNT = 40;

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root    contenedor fijo vacío (#reveal-root)
 * @param {Object}   opts.config     sección QUIZ de js/config.js (WISH_*)
 * @param {Function} [opts.onFinish] callback al cerrar la tarjeta
 * @returns {{ show: () => void }}
 */
export function createWishCelebration({ root, config, onFinish }) {
    let finished = false;

    function show() {
        const sparks = Array.from({ length: SPARK_COUNT }, () => {
            const style = `left:${rand(2, 98)}%;top:${rand(2, 92)}%;animation-delay:${rand(0, 2.4).toFixed(2)}s;animation-duration:${rand(1.8, 3.6).toFixed(2)}s`;
            return `<span class="wish__spark" style="${style}" aria-hidden="true"></span>`;
        }).join('');

        root.innerHTML = `
            <div class="wish__field" aria-hidden="true">${sparks}</div>
            <div class="wish__card">
                <span class="wish__ornament" aria-hidden="true"></span>
                <h2 class="wish__title">${config.WISH_TITLE}</h2>
                <p class="wish__text">${config.WISH_TEXT}</p>
                <button type="button" class="wish__cta">${config.WISH_BUTTON}</button>
            </div>
        `;
        root.hidden = false;

        root.querySelector('.wish__cta').addEventListener('click', () => {
            if (finished) return;
            finished = true;
            root.classList.add('is-leaving');
            setTimeout(() => { root.hidden = true; }, 800);
            if (onFinish) onFinish();
        });
    }

    return { show };
}
