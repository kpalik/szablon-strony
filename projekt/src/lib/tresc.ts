import { getCollection } from 'astro:content';

type Kolejne = { data: { kolejnosc: string; title: string } };
const poKolei = (a: Kolejne, b: Kolejne) => a.data.kolejnosc.localeCompare(b.data.kolejnosc) || a.data.title.localeCompare(b.data.title, 'pl');

export const aktualnosci = async () => (await getCollection('aktualnosci')).sort((a, b) => +b.data.date - +a.data.date);
export const cechy = async () => (await getCollection('cechy')).sort(poKolei);
export const pytania = async () => (await getCollection('pytania')).sort(poKolei);
export const data = (d: Date) => d.toLocaleDateString('pl-PL', { dateStyle: 'long', timeZone: 'UTC' });
