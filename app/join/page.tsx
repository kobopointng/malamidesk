import { Footer, Header } from '@/components/Chrome';
import JoinForm from '@/components/JoinForm';
export const metadata = { title: 'Register your support' };
export default function Page() { return <><Header solid /><main id="main" className="wrap page join"><div className="jl"><h1>Stand up and be counted.</h1><p>Register once. You join the live count, get a supporter card to share, and hear about meetings near you.</p><img src="/img/malami.webp" alt="Abubakar Malami, SAN" width="1166" height="1349" /></div><JoinForm /></main><Footer /></>; }
