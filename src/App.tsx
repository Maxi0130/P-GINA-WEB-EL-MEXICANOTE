import { useEffect, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AboutAndFooter } from './components/AboutAndFooter';
import { CartDrawer } from './components/CartDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReservationSection } from './components/ReservationSection';
import { TakeoutSection } from './components/TakeoutSection';
import { PICKUP_WINDOWS } from './data/menuData';
import {
  CartItem,
  MenuItem,
  OrderStatus,
  Reservation,
  SalsaOption,
  TakeoutOrder,
} from './types/restaurant';

const STORAGE_KEYS = {
  cart: 'elmexicanote_cart_v1',
  reservations: 'elmexicanote_reservations_v1',
  orders: 'elmexicanote_orders_v1',
};

const STATUS_PROGRESSION: OrderStatus[] = [
  'Confirmado',
  'En cocina',
  'Empacando',
  'Listo para recoger',
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(STORAGE_KEYS.cart, []));
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    loadFromStorage(STORAGE_KEYS.reservations, [])
  );
  const [orders, setOrders] = useState<TakeoutOrder[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [selectedPickupWindow, setSelectedPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues
    }
  }, [reservations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (
    dish: MenuItem,
    quantity: number,
    salsa: SalsaOption,
    notes: string
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.item.id === dish.id &&
          entry.salsa === salsa &&
          entry.notes === notes
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartId: `${dish.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          item: dish,
          quantity,
          salsa,
          notes,
        },
      ];
    });

    setToastMessage(`Agregado: ${quantity}× ${dish.name}`);
  };

  const handleQuickAdd = (dish: MenuItem) => {
    const defaultSalsa: SalsaOption =
      dish.category === 'Bebidas' || dish.category === 'Postres'
        ? 'Sin salsa'
        : 'Salsa verde cruda';
    addToCart(dish, 1, defaultSalsa, '');
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartId === cartId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (order: TakeoutOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = STATUS_PROGRESSION.indexOf(order.status);
        const nextStatus =
          idx >= 0 && idx < STATUS_PROGRESSION.length - 1
            ? STATUS_PROGRESSION[idx + 1]
            : order.status;
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleCreateReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const cartTotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#181715]">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />

        <MenuSection
          onQuickAdd={handleQuickAdd}
          onSelectDish={(dish) => setSelectedDish(dish)}
        />

        <ReservationSection
          reservations={reservations}
          onCreateReservation={handleCreateReservation}
          onCancelReservation={handleCancelReservation}
        />

        <TakeoutSection
          selectedPickupWindow={selectedPickupWindow}
          onSelectPickupWindow={setSelectedPickupWindow}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onOpenCart={() => setIsCartOpen(true)}
          orders={orders}
          onAdvanceOrderStatus={handleAdvanceOrderStatus}
        />

        <AboutAndFooter />
      </main>

      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        selectedPickupWindow={selectedPickupWindow}
        onSelectPickupWindow={setSelectedPickupWindow}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Quick Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 bg-[#181715] text-white text-sm rounded-xl shadow-lg border border-[#3B3934]"
        >
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0" />
          <span className="font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1.5 pl-3 ml-1 border-l border-[#3B3934] text-xs font-semibold text-[#FDE68A] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Ver pedido</span>
          </button>
        </div>
      )}
    </div>
  );
}
