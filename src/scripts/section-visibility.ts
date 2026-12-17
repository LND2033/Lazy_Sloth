// Own-site dialog behavior only. Links keep their native fallback when dialog
// support is unavailable; this module neither reads fields nor sends requests.
export function initializeSectionVisibility(root: Document = document): void {
  root.querySelectorAll<HTMLDialogElement>('dialog[data-section-dialog]').forEach((dialog) => {
    if (typeof dialog.showModal !== 'function') return;
    const triggers = Array.from(root.querySelectorAll<HTMLElement>('[data-section-trigger]'))
      .filter((trigger) => trigger.dataset.sectionTrigger === dialog.id);
    if (!triggers.length) return;
    let lastTrigger: HTMLElement = triggers[0];
    let autoOpenObserver: IntersectionObserver | undefined;

    const sync = () => {
      triggers.forEach((trigger) => {
        trigger.setAttribute('aria-expanded', String(dialog.open));
        const label = trigger.querySelector<HTMLElement>('[data-section-label]');
        if (label) {
          label.hidden = false;
          label.textContent = dialog.open ? trigger.dataset.hideLabel || 'Hide' : trigger.dataset.showLabel || 'Show';
        }
      });
    };
    const open = (trigger?: HTMLElement) => {
      if (trigger) lastTrigger = trigger;
      autoOpenObserver?.disconnect();
      if (!dialog.open) dialog.showModal();
      sync();
    };
    triggers.forEach((trigger) => {
      trigger.setAttribute('aria-controls', dialog.id);
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        if (dialog.open) dialog.close();
        else open(trigger);
      });
    });
    dialog.querySelectorAll<HTMLElement>('[data-section-close]').forEach((button) => {
      button.addEventListener('click', () => dialog.close());
    });
    // Native Escape handling and method="dialog" forms both emit close.
    dialog.addEventListener('close', () => {
      sync();
      if (lastTrigger.isConnected) lastTrigger.focus({ preventScroll: true });
    });
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    sync();
    const autoOpenTrigger = triggers.find((trigger) => trigger.hasAttribute('data-section-auto-open'));
    if (autoOpenTrigger && 'IntersectionObserver' in window) {
      autoOpenObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= .6)
          && !root.querySelector('dialog[open]')) open(autoOpenTrigger);
      }, { threshold: .6, rootMargin: '-100px 0px -24px 0px' });
      autoOpenObserver.observe(autoOpenTrigger);
    }
    if (dialog.dataset.initialState === 'shown') open();
  });
}
