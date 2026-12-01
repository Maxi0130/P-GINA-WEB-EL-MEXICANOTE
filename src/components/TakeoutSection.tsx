import { CheckCircle2, Clock, PackageCheck, ShoppingBag } from 'lucide-react';
import { formatMXN, PICKUP_WINDOWS } from '../data/menuData';
import { OrderStatus, TakeoutOrder } from '../types/restaurant';

interface TakeoutSectionProps {
  selectedPickupWindow: string;
  onSelectPickupWindow: (windowLabel: string) => void;
  cartCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  orders: TakeoutOrder[];
  onAdvanceOrderStatus: (orderId: string) => void;
}

const ORDER_STEPS: OrderStatus[] = [
  'Confirmado',
  'En cocina',
  'Empacando',
  'Listo para recoger',
];

export function TakeoutSection({
  selectedPickupWindow,
  onSelectPickupWindow,
  cartCount,
  cartTotal,
  onOpenCart,
  orders,
  onAdvanceOrderStatus,
}: TakeoutSectionProps) {
  return (
    <section id="para-llevar" className="py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Explanation & Pickup Steps */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#991B1B] tracking-wide mb-2">
                Servicio Express en Barra
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181715] tracking-tight text-balance">
                Pedidos para Llevar, Sin Filas
              </h2>
              <p className="mt-2 text-base text-[#524E48] leading-relaxed">
                Preparamos tu orden al momento en empaques térmicos biodegradables que conservan
                crujientes las tortillas y calientes los caldos y salsas.
              </p>
            </div>

            <div className="bg-white border border-[#E3DFD7] rounded-xl divide-y divide-[#EFECE6]">
              <div className="p-5">
                <h3 className="text-sm font-semibold text-[#181715]">
                  01. Elige tus platillos del menú digital
                </h3>
                <p className="text-sm text-[#524E48] mt-1">
                  Personaliza el tipo de salsa y notas de cocina para cada orden de tacos o guiso.
                </p>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-[#181715]">
                  02. Selecciona tu ventana de recolección
                </h3>
                <p className="text-sm text-[#524E48] mt-1">
                  Recoge en 20 a 25 minutos o programa una hora específica del mismo día.
                </p>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-[#181715]">
                  03. Recoge directo en Colima 184
                </h3>
                <p className="text-sm text-[#524E48] mt-1">
                  Muestra tu folio en la barra de entrega rápida y paga al recoger en efectivo o
                  tarjeta.
                </p>
              </div>
            </div>
          </div>

          {/* Right Action Module & Active Orders Tracker */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E3DFD7] rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#181715]">
                  Programa tu Recolección
                </h3>
                <p className="text-sm text-[#524E48] mt-1">
                  Selecciona cuándo pasarás por tu pedido y revisa tu bolsa actual.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PICKUP_WINDOWS.map((windowLabel) => {
                  const active = selectedPickupWindow === windowLabel;
                  return (
                    <button
                      key={windowLabel}
                      type="button"
                      onClick={() => onSelectPickupWindow(windowLabel)}
                      className={`px-3.5 py-3 text-left text-sm rounded-lg border transition-colors cursor-pointer flex items-center gap-2 ${
                        active
                          ? 'border-[#991B1B] bg-[#991B1B]/8 text-[#991B1B] font-semibold'
                          : 'border-[#E3DFD7] bg-[#F8F7F4] text-[#181715] hover:border-[#181715]'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" />
                      <span className="truncate">{windowLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#EFECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#6B655D]">Tu pedido para llevar actual</p>
                  <p className="text-base font-semibold text-[#181715] tabular-nums mt-0.5">
                    {cartCount === 0
                      ? 'Bolsa vacía · Agrega platillos del menú'
                      : `${cartCount} ${cartCount === 1 ? 'platillo' : 'platillos'} · ${formatMXN(cartTotal)}`}
                  </p>
                </div>

                {cartCount > 0 ? (
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Finalizar Pedido</span>
                  </button>
                ) : (
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] bg-[#181715] hover:bg-[#2F2D29] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Ir al Menú
                  </a>
                )}
              </div>
            </div>

            {/* Placed Takeout Orders Tracker */}
            {orders.length > 0 && (
              <div className="bg-white border border-[#E3DFD7] rounded-xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-[#181715]">
                    Seguimiento de Pedidos para Llevar
                  </h3>
                  <span className="text-xs text-[#6B655D] tabular-nums">
                    {orders.length} {orders.length === 1 ? 'orden' : 'órdenes'}
                  </span>
                </div>

                <div className="space-y-4">
                  {orders.map((order) => {
                    const currentStepIdx = ORDER_STEPS.indexOf(order.status);
                    const isReady = order.status === 'Listo para recoger';

                    return (
                      <div
                        key={order.id}
                        className="p-5 bg-[#F8F7F4] border border-[#E3DFD7] rounded-xl space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#181715] tabular-nums">
                                {order.folio}
                              </span>
                              <span aria-hidden="true" className="text-[#8A847A]">
                                ·
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                  isReady ? 'text-[#15803D]' : 'text-[#991B1B]'
                                }`}
                              >
                                {isReady ? (
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                ) : (
                                  <PackageCheck className="w-3.5 h-3.5" />
                                )}
                                {order.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#524E48] mt-1">
                              {order.customerName} · Recoger: {order.pickupWindow}
                            </p>
                          </div>

                          <span className="text-sm font-semibold text-[#181715] tabular-nums">
                            {formatMXN(order.total)}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="grid grid-cols-4 gap-2">
                          {ORDER_STEPS.map((step, idx) => {
                            const completed = idx <= currentStepIdx;
                            return (
                              <div key={step} className="space-y-1.5">
                                <div
                                  className={`h-1.5 rounded-full transition-colors ${
                                    completed
                                      ? isReady
                                        ? 'bg-[#15803D]'
                                        : 'bg-[#991B1B]'
                                      : 'bg-[#E3DFD7]'
                                  }`}
                                />
                                <p
                                  className={`text-[11px] leading-tight ${
                                    completed ? 'font-semibold text-[#181715]' : 'text-[#787168]'
                                  }`}
                                >
                                  {step}
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        {!isReady && (
                          <div className="pt-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => onAdvanceOrderStatus(order.id)}
                              className="text-xs font-medium text-[#524E48] hover:text-[#181715] underline underline-offset-4 cursor-pointer"
                            >
                              Actualizar estado de cocina
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
