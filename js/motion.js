(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lenis = null;
  let pageContext = null;
  let tickerCallback = null;

  function stopPageAnimations() {
    if (pageContext) {
      pageContext.revert();
      pageContext = null;
    }
  }

  function initSmoothScroll() {
    if (reduceMotion.matches || !window.Lenis || !window.gsap || !window.ScrollTrigger) return;
    if (lenis) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.0
    });
    lenis.on('scroll', ScrollTrigger.update);
    tickerCallback = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
    window.__itcLenis = lenis;
  }

  function animateCounters(ctx) {
    const counters = document.querySelectorAll('.badge');
    counters.forEach((badge) => {
      const match = badge.textContent.match(/^(\d+)(\s+available)$/);
      if (!match) return;
      const target = Number(match[1]);
      badge.dataset.count = String(target);
      badge.textContent = `0${match[2]}`;
      gsap.to({ value: 0 }, { value: target, duration: 0.75, ease: 'power2.out',
        onUpdate() { badge.textContent = `${Math.round(this.targets()[0].value)}${match[2]}`; },
        onComplete() { badge.textContent = `${target}${match[2]}`; }
      });
    });
  }

  function initPageMotion() {
    stopPageAnimations();
    if (reduceMotion.matches || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    pageContext = gsap.context(() => {
      const heading = document.querySelector('.blur-heading');
      if (heading) {
        const lines = heading.querySelectorAll('span');
        gsap.fromTo(lines,
          { opacity: 0, y: 12, filter: 'blur(12px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.05, stagger: 0.16, ease: 'power3.out', clearProps: 'filter,transform,opacity' }
        );
      }

      const revealItems = document.querySelectorAll('.section-head, .book-grid, .category-row, #landing3d, .panel, .page-title, .empty, .detail-layout');
      revealItems.forEach((element) => {
        gsap.fromTo(element, { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.72, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });
      animateCounters();
      ScrollTrigger.refresh();
    }, document.getElementById('app'));
  }

  window.initPageMotion = initPageMotion;
  initSmoothScroll();
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', (event) => {
      if (event.matches && lenis) {
        if (tickerCallback) gsap.ticker.remove(tickerCallback);
        lenis.destroy();
        lenis = null;
        tickerCallback = null;
        stopPageAnimations();
        document.documentElement.classList.remove('lenis', 'lenis-smooth');
      } else if (!event.matches) {
        initSmoothScroll();
        initPageMotion();
      }
    });
  }
})();
