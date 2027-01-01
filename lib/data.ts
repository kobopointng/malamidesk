export const ELECTION = '2027-02-06';
export const PUBLISHED_BY = process.env.NEXT_PUBLIC_PUBLISHED_BY || '';
export const CONTACT = process.env.NEXT_PUBLIC_CONTACT || '';

export const LGAS = ['Aleiro', 'Arewa Dandi', 'Argungu', 'Augie', 'Bagudo', 'Birnin Kebbi', 'Bunza', 'Dandi', 'Fakai', 'Gwandu', 'Jega', 'Kalgo', 'Koko/Besse', 'Maiyama', 'Ngaski', 'Sakaba', 'Shanga', 'Suru', 'Wasagu/Danko', 'Yauri', 'Zuru'];
export const OUTSIDE = 'Outside Kebbi';
export const ROLES = ['Just show my support', 'Talk to voters', 'Share online', 'Help on election day'];

// The five areas named when Malami obtained the ADC form (ThisDay, 11 May 2026).
export const PRIORITIES = [
  { key: 'Security', title: 'Bring security back.', text: 'Safe farms. Safe markets. Safe roads to school.', icon: 'shield' },
  { key: 'Education', title: 'Fix public education.', text: 'Better public schools, and children back in class.', icon: 'book' },
  { key: 'Healthcare', title: 'Strengthen healthcare.', text: 'Care that reaches families in every local government.', icon: 'heart' },
  { key: 'Agriculture', title: 'Revive agriculture.', text: 'We have the land, the rivers and the farmers.', icon: 'grain' },
  { key: 'Youth', title: 'Open doors for youth.', text: 'Opportunity at home, so nobody has to leave to succeed.', icon: 'rise' },
] as const;

export const JOURNEY = [
  { y: '1967', t: 'Born in Birnin Kebbi', p: 'He attended Nassarawa Primary School, then the College of Arts and Arabic Studies.' },
  { y: '1991', t: 'Law degree', p: 'Graduated in law from Usmanu Danfodiyo University, Sokoto.' },
  { y: '1992', t: 'Called to the Bar', p: 'He went on to serve Kebbi State as a state counsel and as a magistrate.' },
  { y: '1994', t: 'Public administration', p: 'Earned a master’s degree at the University of Maiduguri.' },
  { y: '2013', t: 'Building a party', p: 'Former National Legal Adviser of the CPC, he worked with the committee drafting the APC manifesto.' },
  { y: '2015', t: 'Attorney-General', p: 'Appointed Minister of Justice and Attorney-General of the Federation on 11 November.' },
  { y: '2019', t: 'Second term', p: 'Re-appointed on 21 August. He served until 29 May 2023.' },
  { y: '2020', t: 'Life Bencher', p: 'Made a Life Bencher. He also holds the rank of Senior Advocate of Nigeria and the national honour CON.' },
  { y: '2026', t: 'ADC candidate', p: 'Affirmed in May as the ADC governorship candidate for Kebbi State, with Zagi Musa Mohammed as running mate.' },
];

export const RECORD = [
  { pre: '$', n: 300, suf: 'm+', t: 'in Abacha funds', p: 'Nigeria’s agreement with the United States and Jersey, signed in February 2020, set the money aside for three major road and bridge projects.' },
  { pre: '$', n: 1.5, suf: 'bn', t: 'claim defeated', p: 'In October 2020 his office won the Interocean Oil arbitration, sparing Nigeria the liability.' },
  { pre: '₦', n: 3.2, suf: 'bn', t: 'in credit for Kebbi', p: 'Khadimiyya, the non-profit he co-founded, reportedly helped about 5,900 people in all 21 local governments access loans during COVID-19.' },
  { pre: '', n: 236, suf: '', t: 'rural boreholes', p: 'Reported as provided by Khadimiyya to rural communities in Kebbi.' },
];

export const SOURCES = [
  ['Wikipedia: Abubakar Malami', 'https://en.wikipedia.org/wiki/Abubakar_Malami'],
  ['ThisDay, 11 May 2026: five priorities', 'https://www.thisdaylive.com/2026/05/11/malami-obtains-kebbi-adc-guber-form/'],
  ['Blueprint, 24 May 2026: ADC ticket', 'https://blueprint.ng/2027-malami-clinches-adc-governorship-ticket-in-kebbi/'],
  ['Signal Newsroom, 11 October 2026: candidate list and election date', 'https://www.signalnewsroom.com/2026/10/final-list-kebbi-state-governorship-election-2027.html'],
];
