import type { Metadata, Viewport } from 'next';
import { Anton, Kaushan_Script, Plus_Jakarta_Sans } from 'next/font/google';
import Smooth from '@/components/Smooth';
import './globals.css';
const body = Plus_Jakarta_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-body' });
const display = Anton({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-display' });
const script = Kaushan_Script({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-script' });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Malami Desk | Abubakar Malami for Kebbi 2027', template: '%s | Malami Desk' },
  description: 'Support Abubakar Malami, SAN, ADC candidate for Governor of Kebbi State. Register, make your campaign flyer and see the priorities.',
  openGraph: { images: ['/img/share.jpg'], siteName: 'Malami Desk', type: 'website' }, twitter: { card: 'summary_large_image' }, icons: '/img/adc.png',
};
export const viewport: Viewport = { themeColor: '#02351f' };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en-NG" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${script.variable}`}><body><a className="skip" href="#main">Skip to content</a><Smooth />{children}</body></html>;
}
