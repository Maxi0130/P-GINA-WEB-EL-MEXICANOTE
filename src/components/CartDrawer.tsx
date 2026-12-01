import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatMXN, PICKUP_WINDOWS } from '../data/menuData';
import { CartItem, TakeoutOrder } from '../types/restaurant';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedPickupWindow: string;
  onSelectPickupWindow: (windowLabel: string) => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: TakeoutOrder) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  selectedPickupWindow,
  onSelectPickupWindow,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tarjeta al recoger en sucursal');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<TakeoutOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (items.length === 0) return;

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();

    if (cleanName.length < 3) {
      setErrorMsg('Ingresa tu nombre para etiquetar tu pedido.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Ingresa un teléfono de contacto válido (mínimo 8 dígitos).');
      return;
    }

    const folioNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder: TakeoutOrder = {
      id: `ord-${Date.now()}`,
      folio: `PED-${folioNum}`,
      customerName: cleanName,
      customerPhone: cleanPhone,
      pickupWindow: selectedPickupWindow,
      paymentMethod,
      items: [...items],
      total: subtotal,
      status: 'Confirmado',
      createdAt: new Date().toISOString(),
    };

    onPlaceOrder(newOrder);
    onClearCart();
    setConfirmedOrder(newOrder);
    setCustomerName('');
    setCustomerPhone('');
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E3DFD7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E3DFD7] flex items-center justify-between gap-4">
          <div>
            <h2 id="cart-drawer-title" className="font-display text-xl font-semibold text-[#181715]">
              Pedido para Llevar
            </h2>
            <p className="text-xs text-[#6B655D] mt-0.5">
              Recolección en barra · Colima 184, Roma Norte
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar bolsa de pedido"
            className="w-10 h-10 rounded-lg border border-[#E3DFD7] text-[#524E48] flex items-center justify-center hover:bg-[#F8F7F4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="py-6 space-y-6">
              <div className="flex items-start gap-3 text-[#15803D]">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Pedido Recibido en Cocina
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#181715] mt-1">
                    Folio {confirmedOrder.folio}
                  </h3>
                </div>
              </div>

              <div className="bg-[#F8F7F4] border border-[#E3DFD7] rounded-xl p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B655D]">Cliente</span>
                  <span className="font-semibold text-[#181715]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B655D]">Recolección</span>
                  <span className="font-semibold text-[#181715]">{confirmedOrder.pickupWindow}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B655D]">Pago en sucursal</span>
                  <span className="font-semibold text-[#181715]">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="pt-3 border-t border-[#E3DFD7] flex justify-between">
                  <span className="font-semibold text-[#181715]">Total a pagar</span>
                  <span className="font-semibold text-[#181715] tabular-nums">
                    {formatMXN(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#6B655D]">Resumen de platillos</p>
                <ul className="divide-y divide-[#EFECE6] border border-[#E3DFD7] rounded-xl px-4">
                  {confirmedOrder.items.map((entry) => (
                    <li key={entry.cartId} className="py-3 flex justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium text-[#181715]">
                          {entry.quantity}× {entry.item.name}
                        </p>
                        <p className="text-xs text-[#6B655D]">{entry.salsa}</p>
                      </div>
                      <span className="tabular-nums font-medium text-[#181715]">
                        {formatMXN(entry.item.price * entry.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#para-llevar"
                onClick={handleClose}
                className="block w-full text-center py-3 px-5 bg-[#181715] hover:bg-[#2F2D29] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Ver estado en vivo del pedido
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-xl bg-[#EFECE6] text-[#524E48] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#181715]">
                Tu bolsa está vacía
              </h3>
              <p className="text-sm text-[#524E48] max-w-xs mt-1.5 mb-6">
                Explora nuestro menú digital y agrega tacos, entradas, aguas frescas o postres para
                recoger.
              </p>
              <a
                href="#menu"
                onClick={handleClose}
                className="px-5 py-2.5 bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Explorar Menú Digital
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Item List */}
              <ul className="divide-y divide-[#EFECE6]">
                {items.map((entry) => (
                  <li key={entry.cartId} className="py-4 first:pt-0 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[#181715]">{entry.item.name}</h3>
                        <p className="text-xs text-[#6B655D] mt-0.5">
                          {entry.salsa}
                          {entry.notes ? ` · "${entry.notes}"` : ''}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#181715] tabular-nums shrink-0">
                        {formatMXN(entry.item.price * entry.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E3DFD7] rounded-lg bg-[#F8F7F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.cartId, -1)}
                          aria-label={`Quitar uno de ${entry.item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#181715] hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums text-[#181715]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.cartId, 1)}
                          aria-label={`Agregar uno más de ${entry.item.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#181715] hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.cartId)}
                        aria-label={`Eliminar ${entry.item.name}`}
                        className="inline-flex items-center gap-1 text-xs text-[#6B655D] hover:text-[#991B1B] cursor-pointer py-1 px-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Eliminar</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Pickup & Customer Details Form */}
              <form id="takeout-checkout-form" onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#E3DFD7]" noValidate>
                <div>
                  <label htmlFor="pickup-window" className="block text-xs font-semibold text-[#181715] mb-1.5">
                    Horario de recolección
                  </label>
                  <select
                    id="pickup-window"
                    value={selectedPickupWindow}
                    onChange={(e) => onSelectPickupWindow(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] focus:outline-none focus:border-[#991B1B] cursor-pointer"
                  >
                    {PICKUP_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="takeout-name" className="block text-xs font-semibold text-[#181715] mb-1.5">
                    Nombre quien recoge
                  </label>
                  <input
                    id="takeout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Ramírez"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
                  />
                </div>

                <div>
                  <label htmlFor="takeout-phone" className="block text-xs font-semibold text-[#181715] mb-1.5">
                    Teléfono de contacto
                  </label>
                  <input
                    id="takeout-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="55 9876 5432"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] tabular-nums focus:outline-none focus:border-[#991B1B]"
                  />
                </div>

                <div>
                  <label htmlFor="takeout-payment" className="block text-xs font-semibold text-[#181715] mb-1.5">
                    Método de pago al recoger
                  </label>
                  <select
                    id="takeout-payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] focus:outline-none focus:border-[#991B1B] cursor-pointer"
                  >
                    <option value="Tarjeta al recoger en sucursal">
                      Tarjeta al recoger en sucursal
                    </option>
                    <option value="Efectivo al recoger">Efectivo al recoger</option>
                  </select>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B] bg-[#991B1B]/10 px-3 py-2 rounded-lg">
                    {errorMsg}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {!confirmedOrder && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E3DFD7] bg-[#F8F7F4] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#524E48]">
                <span>Empaque biodegradable</span>
                <span className="tabular-nums">$0 MXN</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#181715]">
                <span>Total del pedido</span>
                <span className="tabular-nums">{formatMXN(subtotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="takeout-checkout-form"
              className="w-full py-3.5 px-5 min-h-[46px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Confirmar Pedido para Llevar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
