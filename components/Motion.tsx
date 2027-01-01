'use client';
import { useEffect } from 'react';
/** One motion language: things rise gently once, and the hero steps back as the page slides over it. */
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let off = () => {}, dead = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (dead) return; gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
      const ctx = gsap.context(() => {
        const ease = 'expo.out';
        gsap.from('.hero h1 .ln > span', { yPercent: 110, duration: 1.3, stagger: 0.1, ease });
        gsap.from('.hero .man', { y: 70, duration: 1.6, ease });
        gsap.from('.hero .fade', { y: 20, autoAlpha: 0, duration: 1.1, delay: 0.35, stagger: 0.08, ease });
        gsap.to('.hero', { scale: 0.94, borderRadius: 36, ease: 'none', scrollTrigger: { trigger: '.sheet', start: 'top bottom', end: 'top top', scrub: true } });
        gsap.to('.hero .dim', { opacity: 0.55, ease: 'none', scrollTrigger: { trigger: '.sheet', start: 'top bottom', end: 'top top', scrub: true } });
        gsap.utils.toArray<HTMLElement>('.rise').forEach((e) => gsap.from(e, { y: 36, autoAlpha: 0, duration: 1.1, ease, scrollTrigger: { trigger: e, start: 'top 90%', once: true } }));
        const cards = gsap.utils.toArray<HTMLElement>('.pcard');
        cards.forEach((e, i) => {
          gsap.from(e.querySelectorAll('path'), { strokeDashoffset: 1, duration: 1.4, stagger: 0.08, ease: 'power2.inOut', scrollTrigger: { trigger: e, start: 'top 70%', once: true } });
          if (cards[i + 1]) gsap.to(e, { scale: 0.95, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } });
        });
      });
      off = () => ctx.revert(); document.fonts.ready.then(() => !dead && ScrollTrigger.refresh());
    }).catch(() => {});
    return () => { dead = true; off(); };
  }, []);
  return null;
}
