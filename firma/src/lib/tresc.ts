import { getCollection } from 'astro:content';

export const aktualnosci = async () => (await getCollection('aktualnosci')).sort((a, b) => +b.data.date - +a.data.date);
export const oferta = async () => (await getCollection('oferta')).sort((a, b) => a.data.kolejnosc.localeCompare(b.data.kolejnosc) || a.data.title.localeCompare(b.data.title, 'pl'));
export const data = (d: Date) => d.toLocaleDateString('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });
