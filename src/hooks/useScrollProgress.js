import { useEffect, useState } from 'react';

export function useScrollProgress() {
  const [navigation, setNavigation] = useState({ activeSection: 'top', scrolled: false });

  useEffect(() => {
    const bar = document.querySelector('.scroll-progress-bar');
    const sections = document.querySelectorAll('main > section[id], footer[id]');
    let frame = 0;
    let lastSection;
    let lastScrolled;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const range = document.documentElement.scrollHeight - height;
      const y = Math.max(0, window.scrollY);
      const progress = range > 0 ? Math.min(1, y / range) : 0;
      let activeSection = 'top';
      for (const section of sections) {
        if (section.getBoundingClientRect().top > height * 0.34 && progress < 1) break;
        activeSection = section.id;
      }

      // The bar follows every frame. React updates only when the menu changes.
      bar?.style.setProperty('--scroll-p', progress.toFixed(4));
      const scrolled = y > 24;
      if (lastSection !== activeSection || lastScrolled !== scrolled) {
        lastSection = activeSection;
        lastScrolled = scrolled;
        setNavigation({ activeSection, scrolled });
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Filtering projects can change the page length without firing a scroll event.
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return navigation;
}
