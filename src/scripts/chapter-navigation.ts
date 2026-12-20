export function initializeChapterNavigation(): void {
  document.querySelectorAll<HTMLElement>('[data-chapter-menu]').forEach((menu) => {
    const toggle = menu.querySelector<HTMLButtonElement>('.chapter-toggle')!;
    const navigation = menu.querySelector<HTMLElement>('.chapter-navigation')!;
    const links = Array.from(navigation.querySelectorAll<HTMLAnchorElement>('a'));
    const chapters = links.map((link, index) => ({
      link,
      section: document.querySelector<HTMLElement>(index === 0 ? '.hero' : link.hash)
    })).filter((chapter) => chapter.section);
    let updateQueued = false;
    const setOpen = (open: boolean) => {
      toggle.setAttribute('aria-expanded', String(open));
      navigation.hidden = !open;
    };
    const updateCurrentChapter = () => {
      const marker = window.innerHeight * .34;
      let current = chapters[0];
      chapters.forEach((chapter) => {
        if (chapter.section!.getBoundingClientRect().top <= marker) current = chapter;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = chapters[chapters.length - 1];
      }
      links.forEach((link) => {
        if (link === current?.link) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      updateQueued = false;
    };
    const queueUpdate = () => {
      if (updateQueued) return;
      updateQueued = true;
      window.requestAnimationFrame(updateCurrentChapter);
    };
    toggle.addEventListener('click', () => setOpen(navigation.hidden));
    links.forEach((link) => link.addEventListener('click', () => {
      setOpen(false);
      const target = document.querySelector<HTMLElement>(link.hash);
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }));
    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || navigation.hidden) return;
      event.preventDefault();
      setOpen(false);
      toggle.focus();
    });
    menu.addEventListener('focusout', (event) => {
      if (!menu.contains(event.relatedTarget as Node | null)) setOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target as Node)) setOpen(false);
    });
    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    updateCurrentChapter();
  });
}
