export type MenuCategory =
  | 'Todos'
  | 'Entradas'
  | 'Tacos'
  | 'Platos Fuertes'
  | 'Bebidas'
  | 'Postres';

export type SpiceLevel = 'Sin picante' | 'Picante suave' | 'Picante medio' | 'Muy picante';

export type SalsaOption =
  | 'Salsa verde cruda'
  | 'Salsa roja tatemada'
  | 'Salsa de chile de árbol'
  | 'Salsa macha de cacahuate'
  | 'Sin salsa';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Todos'>;
  description: string;
  price: number;
  prepMinutes: number;
  spiceLevel: SpiceLevel;
  vegetarian?: boolean;
  glutenFree?: boolean;
  featured?: boolean;
  image?: string;
  portionNote?: string;
}

export interface CartItem {
  cartId: string;
  item: MenuItem;
  quantity: number;
  salsa: SalsaOption;
  notes: string;
}

export type OrderStatus = 'Confirmado' | 'En cocina' | 'Empacando' | 'Listo para recoger';

export interface TakeoutOrder {
  id: string;
  folio: string;
  customerName: string;
  customerPhone: string;
  pickupWindow: string;
  paymentMethod: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export type DiningZone = 'Salón Principal' | 'Terraza Agave' | 'Barra de Mezcal';

export interface Reservation {
  id: string;
  folio: string;
  date: string;
  time: string;
  guests: number;
  zone: DiningZone;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes: string;
  createdAt: string;
}
