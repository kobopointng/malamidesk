import { Footer, Header } from '@/components/Chrome';
import { CONTACT, PUBLISHED_BY } from '@/lib/data';
export const metadata = { title: 'Privacy' };
export default function Page() { return <><Header solid /><main id="main" className="wrap page prose"><h1>Your details</h1>
  <h2>What we keep</h2><p>When you register we store your name, phone number, local government, and when you agreed. Registering shows who you support politically, so we treat all of it as sensitive.</p>
  <h2>What we use it for</h2><p>To count supporters and contact you about this campaign. The website shows totals only. Your first name and local government appear publicly only if you tick that box.</p>
  <h2>Your flyer picture</h2><p>Flyers are made inside your own phone or computer. Your picture is never sent to us.</p>
  <h2>Changing your mind</h2><p>You can ask to see, correct or delete your details at any time.{CONTACT ? ` Contact ${CONTACT}.` : ' Contact the campaign office that gave you this link.'}{PUBLISHED_BY && ` This website is run by ${PUBLISHED_BY}.`}</p></main><Footer /></>; }
