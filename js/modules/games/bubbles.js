/* ============================================================
   GAME: BUBBLES — Explota las burbujas de amor.
   Las burbujas suben desde abajo: explota 12 corazones de amor.
   Los corazones rotos 💔 restan uno… pero nunca puedes perder.
   ============================================================ */

import { pick, rand } from '../../utils.js';

const LOVE_EMOJIS = ['❤️', '💕', '💖', '💗', '💘'];
const BAD_EMOJIS = ['💔', '🥀'];

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount   contenedor del juego
 * @param {Object}   opts.config     pregunta del quiz (puede traer goal/loveChance)
 * @param {Function} opts.onWin      callback al completar
 * @returns {{ destroy: () => void }}
 */
export function createBubblesGame({ mount, config, onWin }) {
    const goal = config.goal ?? 12;
    const loveChance = config.loveChance ?? 0.74;
    const spawnEveryMs = config.spawnEveryMs ?? 700;

    mount.innerHTML = `
        <div class="gm gm-bubbles">
            <p class="gm__status">Explotadas: <strong class="gm-bubbles__count">0</strong> / ${goal} 🫧</p>
            <div class="gm-bubbles__field" aria-label="Área de juego: explota las burbujas de amor"></div>
        </div>
    `;

    const field = mount.querySelector('.gm-bubbles__field');
    const countEl = mount.querySelector('.gm-bubbles__count');

    let popped = 0;
    let finished = false;

    function spawn() {
        if (finished) return;

        const isLove = Math.random() < loveChance;
        const bubble = document.createElement('button');
        bubble.type = 'button';
        bubble.className = `gm-bubbles__item ${isLove ? 'is-love' : 'is-bad'}`;
        bubble.textContent = isLove ? pick(LOVE_EMOJIS) : pick(BAD_EMOJIS);
        bubble.style.left = `${rand(4, 90)}%`;
        bubble.style.fontSize = `${rand(24, 36)}px`;
        field.appendChild(bubble);

        const riseMs = rand(3000, 4800);
        const cleanup = setTimeout(() => bubble.remove(), riseMs + 80);
        try {
            bubble.animate(
                [{ transform: 'translateY(0)' }, { transform: `translateY(-${field.clientHeight + 80}px)` }],
                { duration: riseMs, easing: 'linear' },
            ).onfinish = () => bubble.remove();
        } catch {
            /* navegador antiguo sin animaciones: el respaldo de arriba las retira */
        }

        bubble.addEventListener('pointerdown', () => {
            if (finished || bubble.classList.contains('is-popped')) return;
            clearTimeout(cleanup);
            bubble.classList.add('is-popped');
            bubble.disabled = true;

            if (isLove) {
                popped += 1;
            } else {
                popped = Math.max(0, popped - 1);
                field.classList.add('is-ouch');
                setTimeout(() => field.classList.remove('is-ouch'), 260);
            }
            countEl.textContent = String(popped);
            setTimeout(() => bubble.remove(), 300);

            if (popped >= goal) {
                finished = true;
                clearInterval(spawner);
                field.classList.add('is-celebrating');
                setTimeout(onWin, 600);
            }
        });
    }

    const spawner = setInterval(spawn, spawnEveryMs);
    spawn();

    return {
        destroy() {
            finished = true;
            clearInterval(spawner);
        },
    };
}
