import { getDeliveryFee } from '../lib/delivery';

export interface CartItem {
  cartId: string;
  id: string | number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string | null;
  color?: string | null;
  category?: string;
  deliveryEstimate?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export type ShippingCity = 'Yola' | 'Jimeta';

/** Mirrors DELIVERY_AREAS in lib/delivery, the single source of delivery fees. */
export const SHIPPING_FEES: Record<ShippingCity, number> = {
  Yola: getDeliveryFee('Yola'),
  Jimeta: getDeliveryFee('Jimeta'),
};
