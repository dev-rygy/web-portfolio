// Header: typewriter name (once per visit) + blinking cursor; hides on scroll down, returns on scroll up;
// pauses the motion graphic for reduced motion.
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Typewriter ----------------------------------------------------------
  const nameEl = document.querySelector('[data-typewriter]');
  const cursor = document.querySelector('.site-header__cursor');

  const startBlinking = () => {
    if (!reduceMotion) cursor?.classList.add('is-blinking');
  };

  const markTyped = () => {
    try {
      sessionStorage.setItem('rc-typed', '1');
    } catch {
      /* storage blocked — animation will simply replay */
    }
  };

  if (nameEl && root.classList.contains('will-type')) {
    const fullName = nameEl.textContent;
    nameEl.textContent = '';
    nameEl.style.visibility = 'visible';
    root.classList.remove('will-type');

    let i = 0;
    const typeNext = () => {
      nameEl.textContent = fullName.slice(0, ++i);
      if (i < fullName.length) {
        // Slight variation so it feels like real typing.
        setTimeout(typeNext, 65 + Math.random() * 70);
      } else {
        markTyped();
        startBlinking();
      }
    };
    setTimeout(typeNext, 350);
  } else {
    startBlinking();
  }

  // ---- Hide on scroll down, show on scroll up --------------------------------
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('site-nav');
  const SCROLL_THRESHOLD = 8; // px of travel before reacting, so tiny jitters don't toggle the bar

  if (header) {
    let lastY = window.scrollY;

    const onScroll = () => {
      // Clamped so the bounce past the top/bottom of the page on iOS doesn't count as a direction change.
      const maxY = root.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));

      // Always shown at the top of the page and while the mobile menu is open.
      if (y <= header.offsetHeight || nav?.classList.contains('is-open')) {
        header.classList.remove('is-hidden');
        lastY = y;
        return;
      }
      if (Math.abs(y - lastY) < SCROLL_THRESHOLD) return;
      header.classList.toggle('is-hidden', y > lastY);
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Tabbing to a link in the hidden bar brings it back.
    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  }

  // ---- Motion graphic --------------------------------------------------------
  if (reduceMotion) document.querySelector('.site-header__video')?.pause();
})();
