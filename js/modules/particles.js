/* ============================================================
   PARTICLES — Motor de partículas románticas.
   Cada tipo (corazones, pétalos, notas, destellos) se define como
   una fábrica de elementos + su ritmo en PARTICLE_SETTINGS.
   No conoce otros módulos. Devuelve una función stop() por limpieza.
   ============================================================ */

import { PARTICLE_SETTINGS } from '../config.js';
import { prefersReducedMotion } from '../utils.js';

const HEART_EMOJIS = ['💖', '💕', '💗', '💘', '❤️', '💝', '💞', '💓', '💌'];
const NOTE_GLYPHS = ['♪', '♫', '♬', '♭', '♮', '♯'];

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Fábricas: crean el elemento de cada tipo con su posición y ritmo aleatorios. */
const FACTORIES = {
    hearts() {
        const el = document.createElement('div');
        el.className = 'p-heart';
        el.textContent = pick(HEART_EMOJIS);
        el.style.left = `${rand(0, 100)}%`;
        el.style.fontSize = `${rand(18, 30)}px`;
        el.style.animationDuration = `${rand(15, 23)}s`;
        return el;
    },

    petals() {
        const el = document.createElement('div');
        el.className = 'p-petal';
        const size = rand(8, 14);
        el.style.left = `${rand(0, 100)}%`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.animationDuration = `${rand(12, 18)}s`;
        return el;
    },

    notes() {
        const el = document.createElement('div');
        el.className = 'p-note';
        el.textContent = pick(NOTE_GLYPHS);
        el.style.left = `${rand(0, 100)}%`;
        el.style.fontSize = `${rand(20, 30)}px`;
        el.style.animationDuration = `${rand(10, 16)}s`;
        return el;
    },

    sparkles() {
        const el = document.createElement('div');
        el.className = 'p-sparkle';
        el.style.left = `${rand(0, 100)}%`;
        el.style.top = `${rand(0, 100)}%`;
        el.style.animationDuration = `${rand(4, 7)}s`;
        return el;
    },
};

/**
 * Arranca todas las partículas dentro de `layer`.
 * @param {HTMLElement|null} layer capa fija del DOM (id="particles")
 * @returns {() => void} función para detener todo
 */
export function initParticles(layer) {
    if (!layer || prefersReducedMotion()) return () => {};

    const timers = [];

    for (const [type, { everyMs, lifetimeMs }] of Object.entries(PARTICLE_SETTINGS)) {
        const spawn = () => {
            const el = FACTORIES[type]();
            el.style.animationDelay = `${rand(0, 3)}s`;
            layer.appendChild(el);
            setTimeout(() => el.remove(), lifetimeMs);
        };

        timers.push(setInterval(spawn, everyMs));
        timers.push(setTimeout(spawn, rand(0, everyMs))); // arranque escalonado
    }

    return () => timers.forEach((t) => (clearInterval(t), clearTimeout(t)));
}
