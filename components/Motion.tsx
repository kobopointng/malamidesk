'use client';
import { useEffect } from 'react';
/** One motion language: things rise gently once, and the hero steps back as the page slides over it. */
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let off = () => {}, undo = () => {}, dead = false;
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
        gsap.utils.toArray<HTMLElement>('.art img').forEach((e) => gsap.fromTo(e, { yPercent: 16, rotation: -7, scale: 0.86 }, { yPercent: -3, rotation: 2, scale: 1, ease: 'none', scrollTrigger: { trigger: e.parentElement, start: 'top bottom', end: 'center 42%', scrub: 0.6 } }));
        const fan = gsap.utils.toArray<HTMLElement>('.fan canvas');
        fan.forEach((e, i) => gsap.from(e, { rotation: 0, xPercent: (1 - i) * 55, y: 90, duration: 1.4, ease, scrollTrigger: { trigger: '.fan', start: 'top 82%', once: true } }));
        if (matchMedia('(pointer: fine)').matches) {
          const mx = gsap.quickTo('.hero .man', 'x', { duration: 1.1, ease: 'power3' }), gx = gsap.quickTo('.hero .glow', 'x', { duration: 1.6, ease: 'power3' });
          const mv = (e: PointerEvent) => { if (scrollY > innerHeight) return; const k = e.clientX / innerWidth - 0.5; mx(k * -18); gx(k * 46); }; addEventListener('pointermove', mv); undo = () => removeEventListener('pointermove', mv);
        }
        const cards = gsap.utils.toArray<HTMLElement>('.pcard');
        cards.forEach((e, i) => {
          gsap.from(e.querySelectorAll('h3, p'), { y: 34, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease, scrollTrigger: { trigger: e, start: 'top 75%', once: true } });
          if (cards[i + 1]) gsap.to(e, { scale: 0.95, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } });
        });
      });
      off = () => { undo(); ctx.revert(); }; document.fonts.ready.then(() => !dead && ScrollTrigger.refresh());
    }).catch(() => {});
    return () => { dead = true; off(); };
  }, []);
  return null;
}
