import { ArrowRight } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="inicio" className="bg-[#141413] text-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#D6CFC5] tracking-wide mb-4">
              Cocina de Fuego, Comal y Nixtamal · Roma Norte
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white text-balance mb-6">
              Sabor mexicano honesto, hecho al momento.
            </h1>

            <p className="text-base sm:text-lg text-[#C9C3B8] leading-relaxed max-w-xl mb-8">
              Maíz criollo molido cada mañana, moles de cocción lenta y brasas de mezquite.
              Explora nuestro menú digital, reserva tu mesa o haz tu pedido para llevar sin esperar.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-[#991B1B] hover:bg-[#7F1D1D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Ver Menú Digital</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#reservar"
                className="inline-flex items-center px-5 py-3 min-h-[44px] text-sm sm:text-base font-medium text-[#F8F7F4] border border-[#3B3934] hover:border-[#F8F7F4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Reservar Mesa
              </a>
            </div>
          </div>

          {/* Right 16:9 Editorial Visual */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[#2C2A27]">
              <ResilientImage
                src={RESTAURANT_IMAGES.heroFeast}
                alt="Mesa servida en El Mexicanote con tacos al pastor en tortilla azul, guacamole en molcajete y salsas frescas"
                fallbackLabel="Mesa de cocina mexicana tradicional"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#F8F7F4]">
                <span className="font-medium">Trompo de pastor y molcajete al centro</span>
                <span className="text-[#D6CFC5] tabular-nums">Comida y Cena · 13:00 a 23:30</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Hospitality Info Strip */}
        <div className="mt-10 pt-8 border-t border-[#2C2A27] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#9E978D] mb-1">Horario de Servicio</p>
            <p className="text-sm font-semibold text-white tabular-nums">
              Mar a Dom · 13:00 – 23:30
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E978D] mb-1">Pedidos Para Llevar</p>
            <p className="text-sm font-semibold text-white tabular-nums">
              Listos en 20 a 25 minutos
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E978D] mb-1">Tortillería Propia</p>
            <p className="text-sm font-semibold text-white">
              Maíz azul y blanco nixtamalizado
            </p>
          </div>
          <div>
            <p className="text-xs text-[#9E978D] mb-1">Ubicación</p>
            <p className="text-sm font-semibold text-white">
              Colima 184, Roma Norte
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
