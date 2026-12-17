export function initializeProjectOverview(): void {
  document.querySelectorAll<HTMLElement>('[data-project-overview]').forEach((overview) => {
    const captions = Array.from(overview.querySelectorAll<HTMLElement>('[data-paperwing-feature]'));
    const screens = Array.from(overview.querySelectorAll<SVGElement>('[data-screen-feature]'));
    if (!captions.length) return;
    let active = 0;
    const select = (index: number) => {
      active = (index + captions.length) % captions.length;
      captions.forEach((caption, i) => { caption.hidden = i !== active; });
      screens.forEach((screen) => { screen.toggleAttribute('data-active', Number(screen.dataset.screenFeature) === active); });
    };
    overview.querySelectorAll<HTMLButtonElement>('[data-paperwing-next]').forEach((button) => {
      button.addEventListener('click', () => select(active + 1));
      button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') select(active + 1);
        else if (event.key === 'ArrowLeft') select(active - 1);
        else if (event.key === 'Home') select(0);
        else if (event.key === 'End') select(captions.length - 1);
        else return;
        event.preventDefault();
      });
    });
  });
}
