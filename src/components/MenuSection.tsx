import { useMemo, useState } from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { formatMXN, MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { MenuCategory, MenuItem } from '../types/restaurant';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onQuickAdd: (dish: MenuItem) => void;
  onSelectDish: (dish: MenuItem) => void;
}

type DietaryFilter = 'Todos' | 'Vegetariano' | 'Sin picante' | 'Sin gluten';

const DIETARY_FILTERS: DietaryFilter[] = ['Todos', 'Vegetariano', 'Sin picante', 'Sin gluten'];

export function MenuSection({ onQuickAdd, onSelectDish }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Todos');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'Todos' && item.category !== activeCategory) {
        return false;
      }
      if (dietaryFilter === 'Vegetariano' && !item.vegetarian) return false;
      if (dietaryFilter === 'Sin picante' && item.spiceLevel !== 'Sin picante') return false;
      if (dietaryFilter === 'Sin gluten' && !item.glutenFree) return false;

      if (query) {
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchCat = item.category.toLowerCase().includes(query);
        return matchName || matchDesc || matchCat;
      }
      return true;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const featuredPhotographed = useMemo(
    () => filteredItems.filter((item) => Boolean(item.image)),
    [filteredItems]
  );

  const regularCartaItems = useMemo(
    () => filteredItems.filter((item) => !item.image),
    [filteredItems]
  );

  return (
    <section id="menu" className="py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E3DFD7]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#991B1B] tracking-wide mb-2">
              Carta del Día · Cocina y Barra
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181715] tracking-tight text-balance">
              Menú Digital de El Mexicanote
            </h2>
            <p className="mt-2 text-base text-[#524E48]">
              Explora nuestros platillos preparados al momento. Haz clic en cualquier platillo para
              elegir salsa o agrégalo directo a tu pedido para llevar.
            </p>
          </div>

          {/* Search & Dietary Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#787168] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar tacos, mole, aguas..."
                aria-label="Buscar platillos en el menú"
                className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm bg-white border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-[#787168] absolute left-3 pointer-events-none"
                strokeWidth={1.75}
              />
              <select
                value={dietaryFilter}
                onChange={(e) => setDietaryFilter(e.target.value as DietaryFilter)}
                aria-label="Filtrar por preferencia alimentaria"
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 min-h-[42px] text-sm bg-white border border-[#E3DFD7] rounded-lg text-[#181715] focus:outline-none focus:border-[#991B1B] cursor-pointer"
              >
                {DIETARY_FILTERS.map((filter) => (
                  <option key={filter} value={filter}>
                    Filtro: {filter}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="flex items-center gap-2 overflow-x-auto py-5 border-b border-[#E3DFD7]"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#181715] text-white'
                    : 'bg-[#EFECE6] text-[#524E48] hover:text-[#181715] hover:bg-[#E5E0D6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E3DFD7] rounded-xl mt-8 px-6">
            <p className="font-display text-xl font-semibold text-[#181715] mb-2">
              No encontramos platillos con esos filtros
            </p>
            <p className="text-sm text-[#524E48] mb-5">
              Prueba limpiando la búsqueda o seleccionando otra categoría del menú.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Todos');
                setDietaryFilter('Todos');
                setSearchQuery('');
              }}
              className="px-4 py-2.5 text-sm font-medium bg-[#181715] text-white rounded-lg hover:bg-[#2F2D29] transition-colors cursor-pointer"
            >
              Mostrar toda la carta
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {/* Signature Photographic Dishes */}
            {featuredPhotographed.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181715]">
                    Especialidades de la Casa
                  </h3>
                  <span className="text-xs text-[#6B655D] tabular-nums">
                    {featuredPhotographed.length} platillos destacados
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredPhotographed.map((dish) => (
                    <article
                      key={dish.id}
                      className="group bg-white border border-[#E3DFD7] rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectDish(dish)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-[#991B1B] cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                          <ResilientImage
                            src={dish.image!}
                            alt={dish.name}
                            fallbackLabel={dish.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>

                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-1.5 text-xs text-[#6B655D] mb-1.5">
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.spiceLevel}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectDish(dish)}
                          className="text-left cursor-pointer"
                        >
                          <h4 className="font-display text-lg font-semibold text-[#181715] group-hover:text-[#991B1B] transition-colors leading-snug">
                            {dish.name}
                          </h4>
                        </button>

                        <p className="mt-2 text-sm text-[#524E48] leading-relaxed line-clamp-3 flex-1">
                          {dish.description}
                        </p>

                        <div className="mt-5 pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-3">
                          <div>
                            <span className="text-base font-semibold text-[#181715] tabular-nums">
                              {formatMXN(dish.price)}
                            </span>
                            {dish.portionNote && (
                              <span className="block text-xs text-[#787168]">
                                {dish.portionNote}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onQuickAdd(dish)}
                            aria-label={`Agregar ${dish.name} al pedido`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Agregar</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Complete Digital Menu Editorial Grid */}
            {regularCartaItems.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181715]">
                    {featuredPhotographed.length > 0 ? 'Carta Completa' : 'Platillos Disponibles'}
                  </h3>
                  <span className="text-xs text-[#6B655D] tabular-nums">
                    {regularCartaItems.length} opciones
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 bg-white border border-[#E3DFD7] rounded-xl p-6 sm:p-8">
                  {regularCartaItems.map((dish) => (
                    <div
                      key={dish.id}
                      className="py-5 border-b border-[#EFECE6] last:border-b-0 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B655D]">
                            <span>{dish.category}</span>
                            <span aria-hidden="true">·</span>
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

                          <button
                            type="button"
                            onClick={() => onSelectDish(dish)}
                            className="text-left cursor-pointer group"
                          >
                            <h4 className="font-display text-lg font-semibold text-[#181715] group-hover:text-[#991B1B] transition-colors">
                              {dish.name}
                            </h4>
                          </button>

                          <p className="text-sm text-[#524E48] leading-relaxed">
                            {dish.description}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-base font-semibold text-[#181715] tabular-nums whitespace-nowrap">
                            {formatMXN(dish.price)}
                          </span>
                          {dish.portionNote && (
                            <span className="block text-xs text-[#787168] mt-0.5">
                              {dish.portionNote}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectDish(dish)}
                          className="text-xs font-medium text-[#524E48] hover:text-[#181715] underline underline-offset-4 cursor-pointer"
                        >
                          Personalizar salsa y notas
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(dish)}
                          aria-label={`Agregar ${dish.name} al pedido`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#181715] bg-[#EFECE6] hover:bg-[#181715] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Agregar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
