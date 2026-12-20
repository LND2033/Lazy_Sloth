export function initializeShirtZoom(): void {
  document.querySelectorAll<HTMLElement>('[data-shirt-zoom]').forEach((viewport) => {
    const image = viewport.querySelector<HTMLButtonElement>('.shirt-back-image')!;
    const name = viewport.dataset.projectName;

    const setZoom = (zoomed: boolean) => {
      viewport.dataset.zoomed = String(zoomed);
      image.setAttribute('aria-pressed', String(zoomed));
      image.setAttribute('aria-label', `Zoom ${zoomed ? 'out of' : 'in on'} ${name} back`);
    };

    image.addEventListener('click', (event) => {
      const zoomed = viewport.dataset.zoomed !== 'true';
      const bounds = viewport.getBoundingClientRect();
      const x = event.detail ? event.clientX - bounds.left : viewport.clientWidth / 2;
      const y = event.detail ? event.clientY - bounds.top : viewport.clientHeight / 2;
      const left = viewport.scrollLeft;
      const top = viewport.scrollTop;
      setZoom(zoomed);
      viewport.scrollLeft = zoomed ? (left + x) * 2 - x : 0;
      viewport.scrollTop = zoomed ? (top + y) * 2 - y : 0;
    });

    viewport.closest('dialog')?.addEventListener('close', () => {
      setZoom(false);
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    });
  });
}
