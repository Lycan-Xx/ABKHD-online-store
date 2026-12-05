/**
 * Shared delivery timeline options. Values are stored on products (and copied
 * onto cart lines / orders) while labels are safe to change at any time.
 */
export const DELIVERY_OPTIONS = [
  { value: 'same-day', label: 'Same day', short: 'Same day' },
  { value: '1-2d', label: '1–2 business days', short: '1–2 days' },
  { value: '3-5d', label: '3–5 business days', short: '3–5 days' },
  { value: '1-2w', label: '1–2 weeks', short: '1–2 weeks' },
  { value: '2-4w', label: '2–4 weeks', short: '2–4 weeks' },
  { value: 'contact', label: 'Contact us for timeline', short: 'Contact us' },
] as const;

export type DeliveryEstimate = (typeof DELIVERY_OPTIONS)[number]['value'];

export function getDeliveryOption(value?: string | null) {
  if (!value) return null;
  return DELIVERY_OPTIONS.find((option) => option.value === value) ?? null;
}

/** Human-readable label, or null when the product has no timeline set. */
export function getDeliveryLabel(value?: string | null): string | null {
  return getDeliveryOption(value)?.label ?? null;
}

/** Compact label for tight spaces (product cards). */
export function getDeliveryShortLabel(value?: string | null): string | null {
  return getDeliveryOption(value)?.short ?? null;
}

/**
 * Where we deliver and what it costs. This is the single source for the
 * checkout charge, receipts and the delivery copy on the site: add a town
 * here and every place picks it up.
 */
export const DELIVERY_STATE = 'Adamawa';

export const DELIVERY_AREAS = [
  { city: 'Yola', fee: 1000 },
  { city: 'Jimeta', fee: 1000 },
] as const;

/** Delivery fee for a city, or 0 when we do not deliver there. */
export function getDeliveryFee(city?: string | null): number {
  return DELIVERY_AREAS.find((area) => area.city === city)?.fee ?? 0;
}

const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

/** "Yola and Jimeta" */
export const DELIVERY_CITIES_TEXT = DELIVERY_AREAS.map((a) => a.city)
  .join(', ')
  .replace(/, ([^,]*)$/, ' and $1');

/** "₦1,000 each" when every area costs the same, else "₦1,000 to Yola, ₦1,500 to Jimeta". */
export const DELIVERY_FEES_TEXT = DELIVERY_AREAS.every((a) => a.fee === DELIVERY_AREAS[0].fee)
  ? `${naira(DELIVERY_AREAS[0].fee)}${DELIVERY_AREAS.length > 1 ? ' each' : ''}`
  : DELIVERY_AREAS.map((a) => `${naira(a.fee)} to ${a.city}`).join(', ');
