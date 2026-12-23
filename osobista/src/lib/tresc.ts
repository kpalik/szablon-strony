import { getCollection } from 'astro:content';

export const blog = async () => (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
/** Tag jako fragment adresu, np. „Życie codzienne” to zycie-codzienne. */
export const adresTagu = (t: string) =>
  t.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/[^a-z0-9 -]/g, '').trim().replace(/[ -]+/g, '-') || 'inne';
export const data = (d: Date) => d.toLocaleDateString('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });
