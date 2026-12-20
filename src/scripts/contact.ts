export function initializeContact(): void {
  const form = document.querySelector<HTMLFormElement>('#sloth-mail-form');
  const message = document.querySelector<HTMLTextAreaElement>('#sloth-mail-message');
  const status = document.querySelector<HTMLElement>('#sloth-mail-status');
  const copy = document.querySelector<HTMLButtonElement>('[data-copy-email]');
  if (!form || !message || !status) return;
  form.hidden = false;
  const hint = document.getElementById('sloth-mail-hint');
  if (hint) hint.hidden = false;
  if (copy) copy.hidden = false;

  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const body = message.value.trim().replace(/\r?\n/g, '\r\n');
    if (!body) {
      message.setCustomValidity('Write a message first.');
      message.reportValidity();
      return;
    }
    status.textContent = 'No email app? Copy the address above.';
    window.location.href = `mailto:info@lazysloth.de?body=${encodeURIComponent(body)}`;
  });
  copy?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('info@lazysloth.de');
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select and copy info@lazysloth.de.';
    }
  });
}
