export function initializeComicReaders(): void {
  document.querySelectorAll<HTMLElement>('[data-comic-reader]').forEach((reader) => {
    const pages = Array.from(reader.querySelectorAll<HTMLElement>('[data-comic-page]'));
    const previous = reader.querySelector<HTMLButtonElement>('[data-comic-prev]')!;
    const next = reader.querySelector<HTMLButtonElement>('[data-comic-next]')!;
    const status = reader.querySelector<HTMLElement>('[data-comic-status]')!;
    const book = reader.querySelector<HTMLElement>('[data-comic-book]')!;
    const dialog = reader.querySelector<HTMLDialogElement>('[data-comic-dialog]')!;
    const readingArea = reader.querySelector<HTMLElement>('.comic-reading-area')!;
    const open = reader.querySelector<HTMLButtonElement>('[data-comic-open]')!;
    const spread = window.matchMedia('(min-width: 800px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    let touch: { x: number; y: number } | null = null;

    const pageStep = () => spread.matches ? 2 : 1;
    const show = (index: number, animate = true) => {
      const step = pageStep();
      const target = Math.floor(Math.max(0, Math.min(pages.length - 1, index)) / step) * step;
      const direction = target >= active ? 1 : -1;
      active = target;
      const end = Math.min(active + step, pages.length);
      pages.forEach((page, i) => { page.hidden = i < active || i >= end; });
      previous.disabled = active === 0;
      next.disabled = end === pages.length;
      if (document.activeElement === previous && previous.disabled || document.activeElement === next && next.disabled) {
        book.focus({ preventScroll: true });
      }
      status.textContent = step === 2 ? `Pages ${active + 1}–${end} / ${pages.length}` : `Page ${active + 1} / ${pages.length}`;
      readingArea.scrollTop = 0;
      if (animate && !reducedMotion.matches) book.animate([
        { opacity: .5, transform: `perspective(1400px) rotateY(${direction * 3}deg)` },
        { opacity: 1, transform: 'perspective(1400px) rotateY(0deg)' }
      ], { duration: 230, easing: 'ease-out' });
    };

    open.addEventListener('click', () => {
      dialog.showModal();
      open.setAttribute('aria-expanded', 'true');
      show(active, false);
      book.focus({ preventScroll: true });
    });
    dialog.addEventListener('close', () => {
      open.setAttribute('aria-expanded', 'false');
      open.focus({ preventScroll: true });
    });
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    previous.addEventListener('click', () => show(active - pageStep()));
    next.addEventListener('click', () => show(active + pageStep()));
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); show(active + pageStep()); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - pageStep()); }
      else if (event.key === 'Home') { event.preventDefault(); show(0); }
      else if (event.key === 'End') { event.preventDefault(); show(pages.length - 1); }
    });
    spread.addEventListener('change', () => show(active, false));
    book.addEventListener('touchstart', (event) => {
      if ((window.visualViewport?.scale ?? 1) > 1) { touch = null; return; }
      touch = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
    }, { passive: true });
    book.addEventListener('touchmove', (event) => {
      if (event.touches.length !== 1) touch = null;
    }, { passive: true });
    book.addEventListener('touchend', (event) => {
      if (!touch || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touch.x;
      const dy = event.changedTouches[0].clientY - touch.y;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) show(active + (dx < 0 ? pageStep() : -pageStep()));
      touch = null;
    }, { passive: true });
    book.addEventListener('touchcancel', () => { touch = null; }, { passive: true });
  });
}
