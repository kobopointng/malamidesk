import { Footer, Header } from '@/components/Chrome';
import FlyerMaker from '@/components/FlyerMaker';
export const metadata = { title: 'Make your campaign flyer', description: 'Add your picture and name to an Abubakar Malami campaign flyer and share it.' };
export default function Page() { return <><Header solid /><main id="main" className="tint"><div className="wrap page"><h1>Make your flyer</h1><FlyerMaker /></div></main><Footer /></>; }
