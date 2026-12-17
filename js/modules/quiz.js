/* ============================================================
   QUIZ — Test de los 500 días: intro → 10 preguntas → final.
   Las preguntas normales (type:'choice') se responden con un
   toque; los juegos (type:'game') se montan en el escenario y
   avisan con onWin(). Equivocarse no bloquea nada: el test
   siempre termina en amor. Guarda el progreso si `persist`.
   ============================================================ */

import { loadFlag, saveFlag } from '../utils.js';
import { createMemoryGame } from './games/memory.js';
import { createImpostorGame } from './games/impostor.js';
import { createMeterGame } from './games/meter.js';
import { createSimonGame } from './games/simon.js';
import { createBubblesGame } from './games/bubbles.js';

const GAME_FACTORIES = {
    memory: createMemoryGame,
    impostor: createImpostorGame,
    meter: createMeterGame,
    simon: createSimonGame,
    bubbles: createBubblesGame,
};

/**
 * @param {Object}   opts
 * @param {HTMLElement} opts.root          contenedor fijo vacío (#quiz-root)
 * @param {Object}   opts.config            sección QUIZ de js/config.js
 * @param {string}   [opts.storagePrefix]   prefijo para guardar progreso
 * @param {boolean}  [opts.persist]         ¿guardar progreso en localStorage?
 * @param {Function} opts.onComplete        callback (score) al terminar el test
 * @returns {{ begin: () => void }}
 */
export function createQuiz({ root, config, storagePrefix = null, persist = false, onComplete }) {
    let index = 0;
    let score = 0;
    let activeGame = null;

    /* ---------- Ayudantes ---------- */

    /** Guarda el progreso: `completed` = número de preguntas ya respondidas.
     *  El score viaja junto, así reanudar nunca cuenta un acierto doble. */
    function saveProgress(completed) {
        if (!persist || !storagePrefix) return;
        saveFlag(`${storagePrefix}.progress`, String(completed));
        saveFlag(`${storagePrefix}.score`, String(score));
    }

    function heartsSpans(answered) {
        return Array.from({ length: config.QUESTIONS.length }, (_, i) =>
            `<span class="quiz__heart${i < answered ? ' is-filled' : ''}" aria-hidden="true">${i < answered ? '♥' : '♡'}</span>`).join('');
    }

    function destroyActiveGame() {
        if (activeGame) {
            try { activeGame.destroy(); } catch { /* nada que detener */ }
            activeGame = null;
        }
    }

    function goNext() {
        index += 1;
        saveProgress(index);
        if (index >= config.QUESTIONS.length) renderFinal();
        else renderQuestion(index);
    }

    /* ---------- Pantalla 1: intro ---------- */

    function renderIntro() {
        root.innerHTML = `
            <div class="quiz__card glass-card is-entering">
                <div class="quiz__art" aria-hidden="true">💌</div>
                <h2 class="quiz__title">${config.INTRO_TITLE}</h2>
                <p class="quiz__text">${config.INTRO_TEXT}</p>
                <button type="button" class="quiz__cta">${config.INTRO_BUTTON}</button>
            </div>
        `;
        root.querySelector('.quiz__cta').addEventListener('click', () => {
            index = 0;
            saveProgress(0);
            renderQuestion(0);
        });
    }

    /* ---------- Pantalla 2: cada pregunta ---------- */

    function renderQuestion(i) {
        destroyActiveGame();
        const item = config.QUESTIONS[i];

        root.innerHTML = `
            <div class="quiz__card glass-card is-entering">
                <header class="quiz__top">
                    <span class="quiz__count">Pregunta ${i + 1} de ${config.QUESTIONS.length}</span>
                    <div class="quiz__hearts">${heartsSpans(i)}</div>
                </header>
                <div class="quiz__stage"></div>
            </div>
        `;

        const stage = root.querySelector('.quiz__stage');
        if (item.type === 'game') renderGame(stage, item);
        else renderChoice(stage, item);
    }

    function renderChoice(stage, item) {
        stage.innerHTML = `
            <h3 class="quiz__q">${item.q}</h3>
            <div class="quiz__options">
                ${item.options.map((opt, i) => `<button type="button" class="quiz__option" data-i="${i}">${opt}</button>`).join('')}
            </div>
            <div class="quiz__feedback" hidden>
                <p class="quiz__aww"></p>
                <button type="button" class="quiz__cta quiz__cta--next">${config.NEXT_BUTTON}</button>
            </div>
        `;

        const feedback = stage.querySelector('.quiz__feedback');
        const awwEl = stage.querySelector('.quiz__aww');
        const options = [...stage.querySelectorAll('.quiz__option')];
        let answered = false;

        options.forEach((btn) => btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;

            const chosen = Number(btn.dataset.i);
            const right = chosen === item.correct;
            if (right) score += 1;
            saveProgress(index + 1); // respondió: si cierra aquí, al volver se pasa a la siguiente

            btn.classList.add(right ? 'is-right' : 'is-wrong');
            options.forEach((other) => {
                other.disabled = true;
                if (Number(other.dataset.i) === item.correct) other.classList.add('is-reveal');
            });

            awwEl.textContent = right ? item.aww : `${config.WRONG_PREFIX} ${item.options[item.correct]} — ${item.aww}`;
            feedback.hidden = false;
            feedback.querySelector('.quiz__cta--next').addEventListener('click', goNext);
        }));
    }

    function renderGame(stage, item) {
        stage.innerHTML = `
            <h3 class="quiz__q">${item.title}</h3>
            <p class="quiz__hint">${item.hint}</p>
            <div class="gm-mount"></div>
            <div class="quiz__feedback" hidden>
                <p class="quiz__aww quiz__aww--win">${config.GAME_WON}</p>
                <button type="button" class="quiz__cta quiz__cta--next">${config.NEXT_BUTTON}</button>
            </div>
        `;

        const factory = GAME_FACTORIES[item.game];
        if (!factory) {
            // Juego no reconocido en config: no detenemos el regalo
            stage.querySelector('.quiz__feedback').hidden = false;
            return;
        }

        activeGame = factory({
            mount: stage.querySelector('.gm-mount'),
            config: item,
            onWin: () => {
                score += 1; // completar el juego también cuenta como acierto (máx. 10/10)
                saveProgress(index + 1);
                stage.querySelector('.quiz__feedback').hidden = false;
                stage.querySelector('.quiz__cta--next').addEventListener('click', goNext);
            },
        });
    }

    /* ---------- Pantalla 3: final ---------- */

    function renderFinal() {
        destroyActiveGame();
        const verdict = score >= 8 ? config.FINAL_HIGH : config.FINAL_LOW;

        root.innerHTML = `
            <div class="quiz__card glass-card is-entering">
                <div class="quiz__burst" aria-hidden="true">💘</div>
                <h2 class="quiz__title">${config.FINAL_TITLE}</h2>
                <p class="quiz__verdict">${verdict}</p>
                <p class="quiz__score">Resultado: ${score} de ${config.QUESTIONS.length} aciertos</p>
                <p class="quiz__text">${config.FINAL_MESSAGES[0]}</p>
                <p class="quiz__text quiz__text--hand">${config.FINAL_MESSAGES[1]}</p>
                <button type="button" class="quiz__cta">${config.FINAL_BUTTON}</button>
            </div>
        `;
        root.querySelector('.quiz__cta').addEventListener('click', () => onComplete(score));
    }

    /* ---------- Inicio (con reanudación si ya había avanzado) ---------- */

    function begin() {
        root.hidden = false;

        if (persist && storagePrefix) {
            const savedIndex = Number(loadFlag(`${storagePrefix}.progress`) ?? '0');
            const savedScore = Number(loadFlag(`${storagePrefix}.score`) ?? '0');
            index = Number.isFinite(savedIndex) && savedIndex >= 0 && savedIndex <= config.QUESTIONS.length ? savedIndex : 0;
            score = Number.isFinite(savedScore) && savedScore >= 0 && savedScore <= config.QUESTIONS.length ? savedScore : 0;
        }

        if (index >= config.QUESTIONS.length) renderFinal();
        else if (index > 0) renderQuestion(index);
        else renderIntro();
    }

    return { begin };
}
