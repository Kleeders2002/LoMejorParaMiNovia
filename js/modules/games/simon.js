/* ============================================================
   GAME: SIMON — Repite la melodía de amor.
   Los 4 corazones brillan en un orden; tócalos en el mismo orden.
   3 rondas (de 3, 4 y 5 luces). Equivocarse no penaliza: la misma
   ronda se repite con cariño hasta lograrla.
   ============================================================ */

import { randInt, sleep } from '../../utils.js';

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount   contenedor del juego
 * @param {Object}   opts.config     pregunta del quiz (puede traer pads/lengths)
 * @param {Function} opts.onWin      callback al completar
 * @returns {{ destroy: () => void }}
 */
export function createSimonGame({ mount, config, onWin }) {
    const pads = config.pads ?? ['💖', '💛', '💙', '💚'];
    const startLength = config.startLength ?? 3;
    const endLength = config.endLength ?? 5;

    mount.innerHTML = `
        <div class="gm gm-simon">
            <p class="gm__status"><strong class="gm-simon__round">Ronda 1</strong> <span class="gm-simon__hinttext">· mira y repite</span></p>
            <div class="gm-simon__board">
                ${pads.map((emoji, i) => `<button type="button" class="gm-simon__pad gm-simon__pad--${i}" data-pad="${i}" aria-label="Corazón ${i + 1}">${emoji}</button>`).join('')}
            </div>
            <p class="gm-simon__msg" role="status">Observa la secuencia… 👀</p>
        </div>
    `;

    const roundEl = mount.querySelector('.gm-simon__round');
    const msgEl = mount.querySelector('.gm-simon__msg');
    const padEls = [...mount.querySelectorAll('.gm-simon__pad')];

    const totalRounds = endLength - startLength + 1;
    let round = 0;
    let seq = [];
    let step = 0;
    let showing = false;
    let alive = true;
    let gen = 0; // token anti-carreras al destruir el juego

    function flash(padIdx, ms) {
        const el = padEls[padIdx];
        el.classList.add('is-lit');
        return sleep(ms).then(() => {
            if (alive) el.classList.remove('is-lit');
        });
    }

    async function playRound() {
        const myGen = gen += 1;
        showing = true;
        step = 0;
        seq = Array.from({ length: startLength + round }, () => randInt(0, pads.length - 1));
        roundEl.textContent = `Ronda ${round + 1} de ${totalRounds}`;
        msgEl.textContent = 'Observa la secuencia… 👀';

        await sleep(700);
        for (const padIdx of seq) {
            if (!alive || myGen !== gen) return;
            await flash(padIdx, 420);
            await sleep(160);
        }
        if (!alive || myGen !== gen) return;
        showing = false;
        msgEl.textContent = '¡Ahora te toca a ti! 💕';
    }

    padEls.forEach((el) => el.addEventListener('pointerdown', async () => {
        if (!alive || showing) return;

        flash(Number(el.dataset.pad), 260);

        if (Number(el.dataset.pad) === seq[step]) {
            step += 1;
            if (step !== seq.length) return;

            round += 1;
            if (round >= totalRounds) {
                msgEl.textContent = '¡Melodía perfecta! 🎵💖';
                setTimeout(() => { if (alive) onWin(); }, 700);
            } else {
                msgEl.textContent = '¡Perfecto! Otra ronda… 🥰';
                await sleep(900);
                if (alive) playRound();
            }
        } else {
            msgEl.textContent = 'Casi, mi amor… otra vez 💕';
            await sleep(800);
            if (alive) playRound();
        }
    }));

    playRound();

    return {
        destroy() {
            alive = false;
            gen += 1;
        },
    };
}
