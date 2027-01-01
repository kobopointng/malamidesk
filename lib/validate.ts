import { LGAS, OUTSIDE, ROLES } from './data';

/** Nigerian numbers in any usual form become +234XXXXXXXXXX; other countries need a leading +. */
export function phone(raw: unknown) {
  const s = String(raw ?? '').replace(/[\s().-]/g, '');
  const ng = s.match(/^(?:\+?234|0)0?([789]\d{9})$/);
  if (ng) return '+234' + ng[1];
  return /^\+(?!234)[1-9]\d{7,14}$/.test(s) ? s : null;
}
const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\p{Cc}\p{Cf}<>]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

export function parse(b: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const name = clean(b.name, 60), ward = clean(b.ward, 60), tel = phone(b.phone), lga = String(b.lga ?? ''), role = String(b.role ?? ROLES[0]);
  if (name.length < 2 || !/\p{L}{2}/u.test(name)) errors.name = 'Enter your name.';
  if (!tel) errors.phone = 'Enter a valid phone number, such as 0803 000 0000.';
  if (![...LGAS, OUTSIDE].includes(lga)) errors.lga = 'Choose your local government.';
  if (!ROLES.includes(role)) errors.role = 'Choose one option.';
  if (b.adult !== true || b.consent !== true) errors.consent = 'Tick this box to register.';
  return Object.keys(errors).length ? { errors } : { value: { name, ward, phone: tel!, lga, role, show: b.show === true } };
}
