import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatMXN, SALSA_OPTIONS } from '../data/menuData';
import { MenuItem, SalsaOption } from '../types/restaurant';
import { ResilientImage } from './ResilientImage';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (dish: MenuItem, quantity: number, salsa: SalsaOption, notes: string) => void;
}

export function DishDetailModal({ dish, onClose, onAddToCart }: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [salsa, setSalsa] = useState<SalsaOption>('Salsa verde cruda');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (dish) {
      setQuantity(1);
      setSalsa(
        dish.category === 'Bebidas' || dish.category === 'Postres'
          ? 'Sin salsa'
          : 'Salsa verde cruda'
      );
      setNotes('');
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const showSalsaSelector = dish.category !== 'Bebidas' && dish.category !== 'Postres';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(dish, quantity, salsa, notes.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="w-full max-w-lg bg-[#FFFFFF] border border-[#E3DFD7] rounded-xl overflow-hidden shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {dish.image && (
          <div className="relative aspect-[16/9] w-full bg-[#EFECE6] shrink-0">
            <ResilientImage
              src={dish.image}
              alt={dish.name}
              fallbackLabel={dish.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle del platillo"
              className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#141413]/80 text-white flex items-center justify-center hover:bg-[#141413] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#6B655D] mb-1">
                {dish.category}
                {dish.portionNote ? ` · ${dish.portionNote}` : ''}
                {` · ${dish.prepMinutes} min`}
              </p>
              <h3 id="dish-modal-title" className="font-display text-2xl font-semibold text-[#181715]">
                {dish.name}
              </h3>
            </div>
            {!dish.image && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del platillo"
                className="w-10 h-10 rounded-lg border border-[#E3DFD7] text-[#524E48] flex items-center justify-center hover:bg-[#EFECE6] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          <p className="text-sm text-[#524E48] leading-relaxed">{dish.description}</p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655D] pt-1 border-t border-[#EFECE6]">
            <span>{dish.spiceLevel}</span>
            {dish.vegetarian && (
              <>
                <span aria-hidden="true">·</span>
                <span>Vegetariano</span>
              </>
            )}
            {dish.glutenFree && (
              <>
                <span aria-hidden="true">·</span>
                <span>Sin gluten</span>
              </>
            )}
          </div>

          {showSalsaSelector && (
            <div>
              <label className="block text-sm font-semibold text-[#181715] mb-2">
                Elige tu salsa de acompañamiento
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SALSA_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSalsa(option)}
                    className={`px-3 py-2.5 text-left text-sm rounded-lg border transition-colors cursor-pointer ${
                      salsa === option
                        ? 'border-[#991B1B] bg-[#991B1B]/8 text-[#991B1B] font-semibold'
                        : 'border-[#E3DFD7] text-[#181715] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="dish-notes" className="block text-sm font-semibold text-[#181715] mb-1.5">
              Indicaciones para cocina (opcional)
            </label>
            <input
              id="dish-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={120}
              placeholder="Ej. Sin cebolla, tortillas aparte..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
            />
          </div>

          <div className="pt-3 border-t border-[#E3DFD7] flex items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[#E3DFD7] rounded-lg bg-[#F8F7F4]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Disminuir cantidad"
                className="w-10 h-10 flex items-center justify-center text-[#181715] hover:bg-[#EFECE6] rounded-l-lg cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums text-[#181715]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Aumentar cantidad"
                className="w-10 h-10 flex items-center justify-center text-[#181715] hover:bg-[#EFECE6] rounded-r-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 py-3 px-5 min-h-[44px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer tabular-nums"
            >
              Agregar · {formatMXN(dish.price * quantity)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
