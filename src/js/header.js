// Header: typewriter name (once per visit) + blinking cursor; pauses the motion graphic for reduced motion.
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

  // ---- Motion graphic --------------------------------------------------------
  if (reduceMotion) document.querySelector('.site-header__video')?.pause();
})();
