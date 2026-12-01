// Facts for the homepage. Source: veon/client.json (ids in comments). Nothing here is invented.

export const PHONE_MAIN = { label: "0 800 707 707", href: "tel:0800707707" }; // company.contacts.phones[0]
export const TELEGRAM = { label: "Telegram", href: "https://t.me/AdonisContactCenter_Bot" }; // contacts.messengers[1]
// Viber (contacts.messengers[2]) is intentionally not shown: chatURI looks malformed (concept §8.6).

export const FUTURE_NOTE = "Розділ у розробці";

export type Bank = "right" | "left" | "region";

export interface Branch {
  id: string;
  bank: Bank;
  district: string; // what a visitor looks for first
  metro?: string;
  title: string; // name of the centre as on the client's site
  street: string;
  city: string;
  hours?: string[];
  mapQuery: string;
}

// W-F003 (6 addresses) + contacts.addresses[0–5]. Hours are known only for Osokorky and Podil.
export const BRANCHES: Branch[] = [
  {
    id: "filia-podil",
    bank: "right",
    district: "Поділ",
    metro: "м. Контрактова площа",
    title: "Медичний хірургічний центр на Подолі",
    street: "вул. Спаська, 39",
    city: "Київ",
    hours: ["пн–сб 8:00–20:00", "нд 9:00–17:00"],
    mapQuery: "ADONIS, вул. Спаська, 39, Київ",
  },
  {
    id: "filia-zhylianska",
    bank: "right",
    district: "Жилянська",
    title: "Лікувально-діагностичний центр на Жилянській",
    street: "вул. Жилянська, 72",
    city: "Київ",
    mapQuery: "ADONIS, вул. Жилянська, 72, Київ",
  },
  {
    id: "filia-livoberezhna",
    bank: "left",
    district: "Лівобережна",
    metro: "7 хв від м. Лівобережна",
    title: "Лікувально-діагностичний центр на Лівобережній",
    street: "вул. Раїси Окіпної, 8-Б",
    city: "Київ",
    mapQuery: "ADONIS, вул. Раїси Окіпної, 8-Б, Київ",
  },
  {
    id: "filia-osokorky",
    bank: "left",
    district: "Осокорки",
    metro: "м. Осокорки",
    title: "Центр здоров'я сім'ї ADONIS FAMILY",
    street: "Дніпровська набережна, 26-К",
    city: "Київ",
    hours: ["пн–пт 8:00–20:00", "сб 9:00–18:00", "нд 9:00–15:00"],
    mapQuery: "ADONIS FAMILY, Дніпровська набережна, 26-К, Київ",
  },
  {
    id: "filia-borshchahivka",
    bank: "region",
    district: "Софіївська Борщагівка",
    title: "Лікувально-діагностичний центр у Софіївській Борщагівці",
    street: "вул. Академіка Шалімова, 90",
    city: "Софіївська Борщагівка",
    mapQuery: "ADONIS, вул. Академіка Шалімова, 90, Софіївська Борщагівка",
  },
  {
    id: "filia-obukhiv",
    bank: "region",
    district: "Обухів",
    title: "Медичний центр в Обухові",
    street: "вул. Київська, 115-А",
    city: "Обухів",
    mapQuery: "ADONIS, вул. Київська, 115-А, Обухів",
  },
];

export const mapUrl = (q: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const byBank = (bank: Bank): Branch[] => BRANCHES.filter((b) => b.bank === bank);

// Socials: client.json socials[0–3], status confirmed and linked from the client's site (W-F016).
export const SOCIALS = [
  { label: "Instagram", handle: "@adonis_clinic_ua", href: "https://www.instagram.com/adonis_clinic_ua/" },
  { label: "Facebook", handle: "adoniskiev", href: "https://www.facebook.com/adoniskiev" },
  { label: "YouTube", handle: "@adonis_clinic_ua", href: "https://www.youtube.com/@adonis_clinic_ua" },
  { label: "TikTok", handle: "@adonis.clinic", href: "https://www.tiktok.com/@adonis.clinic" },
];

export const NAV = [
  { href: "#napriamy", label: "Напрями" },
  { href: "#filii", label: "Філії" },
  { href: "#likari", label: "Лікарі" },
  { href: "#pro-adonis", label: "Про ADONIS" },
  { href: "#zapys", label: "Як записатися" },
  { href: "#kontakty", label: "Контакти" },
];
