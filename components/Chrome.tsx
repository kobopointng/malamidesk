import Link from 'next/link';
import FlyerFan from '@/components/FlyerFan';
import { CONTACT, PUBLISHED_BY, SOURCES } from '@/lib/data';
export function Logo() { return <Link href="/" className="logo"><img src="/img/adc.png" alt="" width="42" height="38" /><span>Malami Desk</span></Link>; }
export function Header({ solid = false }: { solid?: boolean }) {
  return <header className={solid ? 'top solid' : 'top'}><Logo /><nav aria-label="Main"><Link href="/#priorities">Priorities</Link><Link href="/malami">Meet Malami</Link><Link href="/#support">Supporters</Link><Link href="/#vote">Vote</Link></nav><div className="acts"><Link href="/flyer" className="txt">Make a flyer</Link><Link href="/join" className="btn light sm">Register</Link></div></header>;
}
export function Footer({ cta = false }: { cta?: boolean }) {
  return <footer className="foot"><div className="wrap">{cta && <div className="final"><div><h2>Your face.<br /><b>Your vote.</b></h2><div className="row"><Link className="btn light" href="/flyer">Make my flyer</Link><Link className="btn glass" href="/join">Register</Link></div></div><FlyerFan /></div>}<div className="cols"><div><Logo /><p>{PUBLISHED_BY ? `Published by ${PUBLISHED_BY}.` : 'For Abubakar Malami, SAN, and the African Democratic Congress in Kebbi State.'}</p>{CONTACT && <p>{CONTACT}</p>}</div>
    <nav aria-label="Footer"><Link href="/flyer">Flyer maker</Link><Link href="/join">Register</Link><Link href="/malami">Meet Malami</Link><Link href="/privacy">Privacy</Link></nav>
    <details><summary>Where the facts come from</summary><ul>{SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}</a></li>)}</ul></details></div>
    <div className="giant" aria-hidden="true">{'MALAMI'.split('').map((l, i) => <span key={i}>{l}</span>)}</div></div></footer>;
}
