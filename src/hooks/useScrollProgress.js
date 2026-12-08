import { useEffect, useState } from 'react';

const SECTION_IDS = ['top', 'about', 'work', 'experience', 'skills', 'achievements', 'contact'];

/**
 * Tracks normalized document scroll progress (0..1) and active section ID
 * for scroll-driven 3D animations and navigation active pill highlighting.
 */
export function useScrollProgress() {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    activeSection: 'about',
    scrolled: false,
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      document.documentElement.style.setProperty('--scroll-p', progress.toFixed(4));

      let currentSection = 'about';
      const offsetMarker = scrollY + window.innerHeight * 0.34;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offsetMarker) {
          currentSection = id;
        }
      }

      setScrollState((prev) => {
        const nextScrolled = scrollY > 24;
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          prev.activeSection === currentSection &&
          prev.scrolled === nextScrolled
        ) {
          return prev;
        }
        return {
          progress,
          activeSection: currentSection === 'top' ? 'about' : currentSection,
          scrolled: nextScrolled,
        };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return scrollState;
}
