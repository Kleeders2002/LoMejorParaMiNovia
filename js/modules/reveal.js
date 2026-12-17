/* ============================================================
   WISH — Celebración al completar el test: el deseo concedido.
   Destellos dorados + tarjeta donde ella ESCRIBE su deseo y lo
   envía por correo (mailto: abre su app de correo con todo
   prellenado, sin servidores ni claves de terceros).
   No conoce al quiz ni a la página; muestra la sección WISH_* de
   config. (El archivo mantiene el nombre reveal.js por historia
   del proyecto.)
   ============================================================ */

import { saveFlag } from '../utils.js';

const SPARK_COUNT = 40;

/**
 * Arma el enlace mailto con el deseo de ella.
 * @param {Object}  config  sección QUIZ de js/config.js
 * @param {string}  email   correo destino (WISH_EMAIL)
 * @param {string}  text    deseo escrito por ella
 * @param {number}  [score] resultado del test (opcional)
 * @returns {string} href mailto listo para navegar
 */
export function wishMailHref(config, email, text, score) {
    const subject = encodeURIComponent(config.WISH_MAIL_SUBJECT);
    const body = encodeURIComponent(
        `${text}\n\n${config.WISH_MAIL_FOOTER}\nResultado del test: ${score ?? '—'}/10.`,
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
}

/** Abre el correo con el deseo y guarda que ya fue enviado. */
export function sendWishByEmail({ config, email, text, score, storagePrefix }) {
    saveFlag(`${storagePrefix}.wish`, text);
    saveFlag(`${storagePrefix}.wishsent`, '1');
    window.location.href = wishMailHref(config, email, text, score);
}

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root    contenedor fijo vacío (#reveal-root)
 * @param {Object}   opts.config     sección QUIZ de js/config.js (WISH_*)
 * @param {string}   opts.email      correo destino (WISH_EMAIL de config)
 * @param {string}   opts.storagePrefix prefijo localStorage (lomejor500)
 * @param {number}   [opts.score]    resultado del test
 * @param {Function} [opts.onSent]   callback justo después de enviar (refresca la sección)
 * @param {Function} [opts.onFinish] callback al cerrar la tarjeta
 * @returns {{ show: () => void }}
 */
export function createWishCelebration({ root, config, email, storagePrefix, score, onSent, onFinish }) {
    let finished = false;

    function sparksHTML() {
        return Array.from({ length: SPARK_COUNT }, () => {
            const style = `left:${rand(2, 98)}%;top:${rand(2, 92)}%;animation-delay:${rand(0, 2.4).toFixed(2)}s;animation-duration:${rand(1.8, 3.6).toFixed(2)}s`;
            return `<span class="wish__spark" style="${style}" aria-hidden="true"></span>`;
        }).join('');
    }

    function renderForm() {
        root.querySelector('.wish__card').innerHTML = `
            <span class="wish__ornament" aria-hidden="true"></span>
            <h2 class="wish__title">${config.WISH_TITLE}</h2>
            <p class="wish__text">${config.WISH_TEXT}</p>
            <label class="wish__prompt" for="wish-input">${config.WISH_PROMPT}</label>
            <textarea class="wish__input" id="wish-input" rows="4" placeholder="${config.WISH_PLACEHOLDER}"></textarea>
            <p class="wish__hint" hidden>${config.WISH_EMPTY_HINT}</p>
            <div class="wish__actions">
                <button type="button" class="wish__send">${config.WISH_SEND}</button>
                <button type="button" class="wish__cta wish__cta--ghost">${config.WISH_BUTTON}</button>
            </div>
        `;

        const input = root.querySelector('.wish__input');
        const hint = root.querySelector('.wish__hint');
        root.querySelector('.wish__send').addEventListener('click', () => {
            const text = (input.value || '').trim();
            if (!text) {
                hint.hidden = false;
                input.focus();
                return;
            }
            sendWishByEmail({ config, email, text, score, storagePrefix });
            if (onSent) onSent();
            renderSent(text);
        });
    }

    function renderSent(text) {
        root.querySelector('.wish__card').innerHTML = `
            <span class="wish__ornament" aria-hidden="true"></span>
            <h2 class="wish__title">${config.WISH_SENT_TITLE}</h2>
            ${text ? `<p class="wish__text wish__text--quote">«${text}»</p>` : ''}
            <p class="wish__text">${config.WISH_SENT_TEXT}</p>
            <div class="wish__actions">
                <button type="button" class="wish__cta wish__cta--ghost">${config.WISH_BUTTON}</button>
            </div>
        `;
        bindClose();
    }

    function bindClose() {
        const btn = root.querySelector('.wish__cta--ghost');
        if (!btn) return;
        btn.addEventListener('click', () => {
            if (finished) return;
            finished = true;
            root.classList.add('is-leaving');
            setTimeout(() => { root.hidden = true; }, 800);
            if (onFinish) onFinish();
        });
    }

    function show() {
        root.innerHTML = `
            <div class="wish__field" aria-hidden="true">${sparksHTML()}</div>
            <div class="wish__card"></div>
        `;
        renderForm();
        root.hidden = false;
    }

    return { show };
}

/* rand local: evita importar utils solo para el polvo */
function rand(min, max) {
    return min + Math.random() * (max - min);
}
