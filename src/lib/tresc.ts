import { getCollection } from 'astro:content';

export const aktualnosci = async () => (await getCollection('aktualnosci')).sort((a, b) => +b.data.date - +a.data.date);
export const uslugi = async () => (await getCollection('uslugi')).sort((a, b) => a.data.kolejnosc.localeCompare(b.data.kolejnosc));
export const data = (d: Date) => d.toLocaleDateString('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });
