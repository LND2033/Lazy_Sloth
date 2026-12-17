export function initializeShirtCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-shirt-carousel]').forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll<HTMLElement>('[data-shirt-slide]'));
    const previous = carousel.querySelector<HTMLButtonElement>('[data-shirt-prev]')!;
    const next = carousel.querySelector<HTMLButtonElement>('[data-shirt-next]')!;
    const status = carousel.querySelector<HTMLElement>('[data-shirt-status]')!;
    if (!slides.length) return;
    let active = 0;

    const show = (index: number) => {
      const moveFocus = slides[active].contains(document.activeElement);
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== active; });
      status.textContent = `${active + 1} / ${slides.length}`;
      if (moveFocus) slides[active].querySelector<HTMLElement>('.model-preview')?.focus({ preventScroll: true });
    };

    previous.addEventListener('click', () => show(active - 1));
    next.addEventListener('click', () => show(active + 1));
    carousel.addEventListener('keydown', (event) => {
      const target = event.target as HTMLElement;
      // Radio buttons keep their own front/back keyboard behavior.
      if (target.closest('dialog, input, select, textarea')) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(active - 1); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); show(active + 1); }
      else if (event.key === 'Home') { event.preventDefault(); show(0); }
      else if (event.key === 'End') { event.preventDefault(); show(slides.length - 1); }
    });
    previous.disabled = next.disabled = slides.length < 2;
  });
}
