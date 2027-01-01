import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import FlyerDemo from '@/components/FlyerDemo';
import { Countdown, CountPill, SupportBoard } from '@/components/Live';
import Motion from '@/components/Motion';
import RopeStage from '@/components/RopeStage';
import { PRIORITIES } from '@/lib/data';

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
        {PRIORITIES.map((p, i) => <article className={`pcard c${i}`} key={p.key} style={{ top: 70 + i * 12 }}><div><h3>{p.title}</h3><p>{p.text}</p></div><div className="art"><img src={`/img/3d/${p.icon}.webp`} alt="" width="900" height="900" loading="lazy" /></div></article>)}</section>

      <section className="wrap"><Link href="/malami" className="meet"><div className="rise"><h2>Lawyer. Magistrate.<br />Attorney-General.</h2><p>Born in Birnin Kebbi. Nigeria’s Minister of Justice from 2015 to 2023.</p><span className="btn light">Meet Malami</span></div><img src="/img/malami.webp" alt="" width="1166" height="1349" loading="lazy" /></Link></section>

      <section id="support" className="wrap"><div className="support"><h2 className="huge">Kebbi is <b>counting.</b></h2><SupportBoard /></div></section>

      <section id="vote" className="wrap vote"><div className="vbox"><div><h2 className="huge">Vote on<br /><b>6 February.</b></h2><Countdown /></div><div className="art"><img src="/img/3d/vote.webp" alt="" width="900" height="900" loading="lazy" /></div></div>
        <ol>{[['Bring your PVC', <>Find your voter card today.</>], ['Know your unit', <>Check it at <a key="a" href="https://www.inecnigeria.org" target="_blank" rel="noopener noreferrer">inecnigeria.org</a>.</>], ['Go early', <>Get accredited, then vote in peace.</>]].map(([t, x], i) => <li className="rise" key={i}><span aria-hidden="true">{i + 1}</span><div><h3>{t}</h3><p>{x}</p></div></li>)}</ol></section>
    </div>
    <Footer cta />
  </div>;
}
