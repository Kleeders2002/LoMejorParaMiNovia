/* ============================================================
   GAME: METER — Sube el medidor de amor hasta 500%.
   Toca rápido el corazón: sube con cada toque y baja despacito.
   Siempre se alcanza la meta: es cuestión de cariño (y dedos).
   ============================================================ */

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.mount   contenedor del juego
 * @param {Object}   opts.config     pregunta del quiz (puede traer goal/perTap)
 * @param {Function} opts.onWin      callback al completar
 * @returns {{ destroy: () => void }}
 */
export function createMeterGame({ mount, config, onWin }) {
    const goal = config.goal ?? 500;
    const perTap = config.perTap ?? 14;
    const decayPerSec = config.decayPerSec ?? 5;

    mount.innerHTML = `
        <div class="gm gm-meter">
            <p class="gm__status">Amor actual: <strong class="gm-meter__value">0%</strong> <span class="gm-meter__goal">· meta: ${goal}%</span></p>
            <button type="button" class="gm-meter__heart" aria-label="Toca el corazón para subir el amor">
                <span class="gm-meter__heart-base" aria-hidden="true">🤍</span>
                <span class="gm-meter__heart-fill" aria-hidden="true">❤️</span>
            </button>
            <p class="gm-meter__msg" role="status">¡Toca, toca, toca! 💘</p>
        </div>
    `;

    const heartBtn = mount.querySelector('.gm-meter__heart');
    const fillEl = mount.querySelector('.gm-meter__heart-fill');
    const valueEl = mount.querySelector('.gm-meter__value');
    const msgEl = mount.querySelector('.gm-meter__msg');

    const MILESTONES = [
        { at: goal * 0.2, msg: '¿Eso es todo? 😉' },
        { at: goal * 0.45, msg: '¡Yo sé que puedes más! 💪' },
        { at: goal * 0.7, msg: 'Este corazón mío late por ti…' },
        { at: goal * 0.9, msg: '¡Casi! ¡No pares! 🔥' },
    ];
    let milestoneIndex = 0;

    let value = 0;
    let finished = false;
    let raf = 0;
    let lastTick = performance.now();

    function render() {
        const pct = Math.min(100, (value / goal) * 100);
        fillEl.style.clipPath = `inset(${100 - pct}% 0 0 0)`;
        valueEl.textContent = `${Math.round(value)}%`;
    }

    function loop(now) {
        if (finished) return;
        const seconds = (now - lastTick) / 1000;
        lastTick = now;
        if (value > 0) value = Math.max(0, value - decayPerSec * seconds);
        render();
        raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    heartBtn.addEventListener('pointerdown', () => {
        if (finished) return;

        value = Math.min(goal, value + perTap);
        heartBtn.classList.remove('is-tap');
        void heartBtn.offsetWidth; // reinicia la animación de latido
        heartBtn.classList.add('is-tap');
        render();

        if (milestoneIndex < MILESTONES.length && value >= MILESTONES[milestoneIndex].at) {
            msgEl.textContent = MILESTONES[milestoneIndex].msg;
            milestoneIndex += 1;
        }

        if (value >= goal) {
            finished = true;
            cancelAnimationFrame(raf);
            msgEl.textContent = `¡${goal}%! Mi amor por ti se desborda 💘`;
            heartBtn.classList.add('is-burst');
            setTimeout(onWin, 900);
        }
    });

    return {
        destroy() {
            finished = true;
            cancelAnimationFrame(raf);
        },
    };
}
