/** Примерные цены и время. Уточнить у клиента. */

export type BodyId = "sedan" | "crossover" | "suv";

export interface BodyType {
  id: BodyId;
  label: string;
  factor: number;
}

export const bodies: readonly BodyType[] = [
  { id: "sedan", label: "Седан", factor: 1 },
  { id: "crossover", label: "Кроссовер", factor: 1.2 },
  { id: "suv", label: "Внедорожник / минивэн", factor: 1.4 },
];

export interface ServiceItem {
  id: string;
  name: string;
  messageName: string;
  minutes: number;
  price: number;
  note?: string;
}

export const services: readonly ServiceItem[] = [
  { id: "wash", name: "Детейлинг-мойка", messageName: "детейлинг-мойка", minutes: 60, price: 1500 },
  { id: "nano", name: "Нано-мойка", messageName: "нано-мойка", minutes: 90, price: 3000 },
  { id: "interior", name: "Химчистка салона", messageName: "химчистка салона", minutes: 240, price: 7000 },
  { id: "fog", name: "Сухой туман", messageName: "сухой туман", minutes: 30, price: 1200 },
  { id: "polish", name: "Полировка кузова", messageName: "полировка кузова", minutes: 300, price: 10000 },
  { id: "ceramic", name: "Керамика", messageName: "керамика", minutes: 420, price: 15000 },
  {
    id: "complex",
    name: "Комплекс",
    messageName: "комплекс",
    minutes: 270,
    price: 8200,
    note: "Детейлинг-мойка, химчистка салона и сухой туман",
  },
];

export const bundleParts = ["wash", "interior", "fog"] as const;

export function money(base: number, factor: number): number {
  return Math.round((base * factor) / 100) * 100;
}

export function scaledMinutes(base: number, factor: number): number {
  return Math.max(10, Math.round((base * factor) / 10) * 10);
}

export function formatRub(value: number): string {
  const formatted = new Intl.NumberFormat("ru-RU").format(value).replace(/\u202f/g, "\u00a0");
  return `${formatted}\u00a0₽`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}\u00a0мин`;
  const hours = Math.round((minutes / 60) * 10) / 10;
  const text = Number.isInteger(hours) ? String(hours) : hours.toFixed(1).replace(".", ",");
  return `${text}\u00a0ч`;
}

export function quote(bodyId: BodyId, selected: ReadonlySet<string>) {
  const body = bodies.find((item) => item.id === bodyId) ?? bodies[0];
  const chosen = services.filter((item) => selected.has(item.id));
  const price = chosen.reduce((sum, item) => sum + money(item.price, body.factor), 0);
  const minutes = chosen.reduce((sum, item) => sum + scaledMinutes(item.minutes, body.factor), 0);
  return { body, chosen, price, minutes };
}

export function bookingText(bodyId: BodyId, selected: ReadonlySet<string>): string {
  const result = quote(bodyId, selected);
  if (!result.chosen.length) {
    return `Здравствуйте! Хочу записаться и узнать цену. Кузов: ${result.body.label}.`;
  }
  const names = result.chosen.map((item) => item.messageName).join(", ");
  const sum = new Intl.NumberFormat("ru-RU").format(result.price).replace(/[\u00a0\u202f]/g, " ");
  return `Здравствуйте! Хочу записаться. Кузов: ${result.body.label}. Услуги: ${names}. Ориентировочно ${sum} ₽.`;
}

export function whatsappLink(text: string): string {
  return `https://wa.me/79898607211?text=${encodeURIComponent(text)}`;
}
