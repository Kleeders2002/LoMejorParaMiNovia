/* ============================================================
   MEMORY MODAL — Ventana emergente con el recuerdo de un día.
   Recibe un <dialog> vacío y lo construye una sola vez.
   Expone open(recuerdo, fecha). No sabe nada del calendario.
   ============================================================ */

import { formatLongDate } from '../utils.js';

/**
 * @param {HTMLDialogElement} dialog elemento <dialog> del documento
 * @returns {{ open: (recuerdo: Object, fecha: Date) => void }}
 */
export function createMemoryModal(dialog) {
    dialog.innerHTML = `
        <div class="memory">
            <button type="button" class="memory__close" aria-label="Cerrar">✕</button>
            <img class="memory__img" alt="" hidden>
            <div class="memory__nav" hidden>
                <button type="button" class="memory__arrow" data-dir="-1" aria-label="Foto anterior">‹</button>
                <span class="memory__dots"></span>
                <button type="button" class="memory__arrow" data-dir="1" aria-label="Foto siguiente">›</button>
            </div>
            <h3 class="memory__title"></h3>
            <p class="memory__date"></p>
            <p class="memory__note" hidden></p>
        </div>
    `;

    const imgEl = dialog.querySelector('.memory__img');
    const navEl = dialog.querySelector('.memory__nav');
    const dotsEl = dialog.querySelector('.memory__dots');
    const titleEl = dialog.querySelector('.memory__title');
    const dateEl = dialog.querySelector('.memory__date');
    const noteEl = dialog.querySelector('.memory__note');

    let images = [];
    let index = 0;

    /* ---------- Galería interna (para días con varias fotos) ---------- */
    function showImage(i) {
        index = (i + images.length) % images.length;
        imgEl.src = images[index];
    }

    function renderGallery() {
        const hasImages = images.length > 0;
        imgEl.hidden = !hasImages;
        navEl.hidden = !hasImages;

        if (!hasImages) return;
        showImage(0);
        imgEl.alt = titleEl.textContent;

        dotsEl.innerHTML = images
            .map((_, i) => `<span class="memory__dot${i === 0 ? ' memory__dot--active' : ''}"></span>`)
            .join('');

        const single = images.length < 2;
        dialog.querySelectorAll('.memory__arrow').forEach((a) => { a.hidden = single; });
    }

    navEl.addEventListener('click', (event) => {
        const arrow = event.target.closest('[data-dir]');
        if (!arrow) return;
        showImage(index + Number(arrow.dataset.dir));
        [...dotsEl.children].forEach((dot, i) => dot.classList.toggle('memory__dot--active', i === index));
    });

    /* ---------- Apertura y cierre ---------- */
    function open(memory, date) {
        titleEl.textContent = memory.title || 'Un recuerdo';
        dateEl.textContent = formatLongDate(date);

        noteEl.textContent = memory.note || '';
        noteEl.hidden = !memory.note;

        images = memory.images || [];
        renderGallery();

        dialog.showModal();
    }

    dialog.querySelector('.memory__close').addEventListener('click', () => dialog.close());

    // Clic en el fondo oscuro también cierra
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });

    return { open };
}
