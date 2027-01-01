import Link from 'next/link';
import { Footer, Header } from '@/components/Chrome';
import Journey from '@/components/Journey';
import { RECORD } from '@/lib/data';
export const metadata = { title: 'Meet Abubakar Malami', description: 'The life, career and record of Abubakar Malami, SAN, ADC candidate for Governor of Kebbi State.' };
export default function Page() { return <><Header solid /><main id="main">
  <div className="mhero"><div className="wrap"><div><h1>Abubakar Malami, <b>SAN</b></h1><p>Lawyer, former magistrate and Attorney-General of the Federation from 2015 to 2023. Now the ADC candidate for Governor of Kebbi State, with Zagi Musa Mohammed as running mate.</p><Link className="btn light" href="/flyer">Make my flyer</Link></div><img src="/img/malami.webp" alt="Abubakar Malami, SAN" width="1166" height="1349" /></div></div>
  <section className="story"><div className="wrap"><h2 className="huge">His journey</h2><Journey /></div></section>
  <section className="wrap rec"><h2 className="huge">His record</h2><div className="grid">{RECORD.map((r) => <div className="stat" key={r.t}><div className="fig">{r.pre}{r.n}{r.suf}</div><h3>{r.t}</h3><p>{r.p}</p></div>)}</div></section>
</main><Footer /></>; }
