import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import FlyerDemo from '@/components/FlyerDemo';
import { Countdown, CountPill, SupportBoard } from '@/components/Live';
import Motion from '@/components/Motion';
import RopeStage from '@/components/RopeStage';
import { PRIORITIES } from '@/lib/data';

const ICON: Record<string, string[]> = {
  shield: ['M100 18 170 44V96c0 46-30 74-70 88-40-14-70-42-70-88V44Z', 'M66 100 92 126 138 76'],
  book: ['M100 56C78 38 48 34 20 38V150c28-4 58 0 80 18 22-18 52-22 80-18V38c-28-4-58 0-80 18Z', 'M100 56V168', 'M42 70c14-1 26 1 38 7M42 98c14-1 26 1 38 7M120 77c12-6 24-8 38-7M120 105c12-6 24-8 38-7'],
  heart: ['M100 172C48 132 18 104 18 68c0-26 20-44 42-44 18 0 32 10 40 26 8-16 22-26 40-26 22 0 42 18 42 44 0 36-30 64-82 104Z', 'M30 98H72L86 70 108 126 122 98H170'],
  grain: ['M100 186V60', 'M100 64c-16-14-16-32 0-48 16 16 16 34 0 48Z', 'M100 100c-4-22-18-32-40-32 2 22 16 34 40 32ZM100 100c4-22 18-32 40-32-2 22-16 34-40 32Z', 'M100 140c-4-22-18-32-40-32 2 22 16 34 40 32ZM100 140c4-22 18-32 40-32-2 22-16 34-40 32Z'],
  rise: ['M20 172H64V130H108V90H152V50H184', 'M24 104 92 40 116 58 168 14', 'M134 14H168V48'],
};
export default function Home() {
  return <div className="home">
    <Motion />
    <div className="hero">
      <div className="glow" aria-hidden="true" />
      <img className="man" src="/img/malami.webp" alt="Abubakar Malami, SAN, in red and blue academic robes" width="1166" height="1349" fetchPriority="high" />
      <div className="shade" aria-hidden="true" />
      <RopeStage />
      <Header />
      <main id="main" className="copy">
        <h1><span className="ln"><span>One vote</span></span><span className="ln"><span>for <b>Kebbi.</b></span></span></h1>
        <div className="side fade"><p>Abubakar Malami for Governor.<br />Vote ADC on 6 February.</p><div className="row"><Link className="btn light" href="/flyer">Make my flyer</Link><Link className="btn glass" href="/join">Register</Link></div></div>
      </main>
      <div className="who fade"><img src="/img/adc.png" alt="African Democratic Congress logo" width="46" height="42" /><div><strong>Abubakar Malami, SAN</strong><span>African Democratic Congress</span></div></div>
      <div className="pill fade"><CountPill /></div>
      <p className="hint fade" aria-hidden="true">Pull a card. Tap to flip it.</p>
      <div className="dim" aria-hidden="true" />
    </div>

    <div className="sheet">
      <FlyerDemo />

      <section id="priorities" className="wrap prio"><h2 className="huge rise">Five priorities.<br /><b>One Kebbi.</b></h2>
        {PRIORITIES.map((p, i) => <article className={`pcard c${i}`} key={p.key} style={{ top: 70 + i * 12 }}><div><h3>{p.title}</h3><p>{p.text}</p></div><svg viewBox="0 0 200 200" aria-hidden="true">{ICON[p.icon].map((d) => <path key={d} d={d} pathLength={1} />)}</svg></article>)}</section>

      <section className="wrap"><Link href="/malami" className="meet"><div className="rise"><h2>Lawyer. Magistrate.<br />Attorney-General.</h2><p>Born in Birnin Kebbi. Nigeria’s Minister of Justice from 2015 to 2023.</p><span className="btn light">Meet Malami</span></div><img src="/img/malami.webp" alt="" width="1166" height="1349" loading="lazy" /></Link></section>

      <section id="support" className="wrap"><div className="support"><h2 className="huge">Kebbi is <b>counting.</b></h2><SupportBoard /></div></section>

      <section id="vote" className="wrap vote"><div className="vtop rise"><h2 className="huge">Vote on<br /><b>6 February.</b></h2><Countdown /></div>
        <ol className="rise"><li><h3>Bring your PVC</h3><p>Find your voter card today.</p></li><li><h3>Know your unit</h3><p>Check it at <a href="https://www.inecnigeria.org" target="_blank" rel="noopener noreferrer">inecnigeria.org</a>.</p></li><li><h3>Go early</h3><p>Get accredited, then vote in peace.</p></li></ol></section>
    </div>
    <Footer cta />
  </div>;
}
