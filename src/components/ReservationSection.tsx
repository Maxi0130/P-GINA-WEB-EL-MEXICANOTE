import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Trash2, Users } from 'lucide-react';
import { DINING_ZONES, RESTAURANT_IMAGES, TIME_SLOTS } from '../data/menuData';
import { DiningZone, Reservation } from '../types/restaurant';
import { ResilientImage } from './ResilientImage';

interface ReservationSectionProps {
  reservations: Reservation[];
  onCreateReservation: (reservation: Reservation) => void;
  onCancelReservation: (id: string) => void;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReservationSection({
  reservations,
  onCreateReservation,
  onCancelReservation,
}: ReservationSectionProps) {
  const [date, setDate] = useState(getTodayDateString);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState<DiningZone>('Salón Principal');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<Reservation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.trim();
    const cleanEmail = customerEmail.trim();

    if (cleanName.length < 3) {
      setErrorMsg('Por favor ingresa tu nombre completo para la reserva.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setErrorMsg('Ingresa un número de teléfono válido (al menos 8 dígitos).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Ingresa un correo electrónico válido para enviarte tu folio.');
      return;
    }

    const folioNum = Math.floor(1000 + Math.random() * 9000);
    const newReservation: Reservation = {
      id: `res-${Date.now()}`,
      folio: `RES-${folioNum}`,
      date,
      time,
      guests,
      zone,
      customerName: cleanName,
      customerPhone: cleanPhone,
      customerEmail: cleanEmail,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onCreateReservation(newReservation);
    setLatestConfirmation(newReservation);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerEmail('');
    setNotes('');
  };

  return (
    <section id="reservar" className="py-16 lg:py-20 bg-[#EFECE6] border-b border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#991B1B] tracking-wide mb-2">
            Hospitalidad y Sobremesa
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181715] tracking-tight text-balance">
            Reserva tu Mesa en El Mexicanote
          </h2>
          <p className="mt-2 text-base text-[#524E48]">
            Asegura tu lugar en el salón principal, nuestra terraza arbolada o la barra de
            mezcales. Confirmación inmediata sin cargos por reservación.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Dining Room Visual & Zones */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-[#E3DFD7] rounded-xl overflow-hidden">
              <div className="aspect-[16/9] w-full bg-[#E5E0D6]">
                <ResilientImage
                  src={RESTAURANT_IMAGES.interior}
                  alt="Interior del salón principal de El Mexicanote con mesas de roble y lámparas tejidas"
                  fallbackLabel="Salón principal de El Mexicanote"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 divide-y divide-[#EFECE6]">
                {DINING_ZONES.map((z) => (
                  <div key={z.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display text-base font-semibold text-[#181715]">
                        {z.name}
                      </h3>
                      <span className="text-xs text-[#6B655D]">{z.capacityNote}</span>
                    </div>
                    <p className="text-sm text-[#524E48] leading-relaxed">{z.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Reservations List */}
            {reservations.length > 0 && (
              <div className="bg-white border border-[#E3DFD7] rounded-xl p-6">
                <h3 className="font-display text-lg font-semibold text-[#181715] mb-3">
                  Tus Reservas Activas
                </h3>
                <div className="divide-y divide-[#EFECE6]">
                  {reservations.map((res) => (
                    <div
                      key={res.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <div className="text-sm">
                        <p className="font-semibold text-[#181715] tabular-nums">
                          {res.folio} · {res.date} a las {res.time}
                        </p>
                        <p className="text-xs text-[#524E48] mt-0.5">
                          {res.guests} {res.guests === 1 ? 'persona' : 'personas'} · {res.zone} ·{' '}
                          {res.customerName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCancelReservation(res.id)}
                        aria-label={`Cancelar reserva ${res.folio}`}
                        className="p-2 text-[#6B655D] hover:text-[#991B1B] rounded-lg hover:bg-[#F8F7F4] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white border border-[#E3DFD7] rounded-xl p-6 sm:p-8 flex flex-col justify-center">
            {latestConfirmation ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3 text-[#15803D]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider">
                      Reserva Confirmada
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181715] mt-1">
                      Te esperamos en El Mexicanote
                    </h3>
                  </div>
                </div>

                <div className="bg-[#F8F7F4] border border-[#E3DFD7] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#6B655D]">Folio de confirmación</p>
                    <p className="font-semibold text-[#181715] tabular-nums mt-0.5">
                      {latestConfirmation.folio}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B655D]">A nombre de</p>
                    <p className="font-semibold text-[#181715] mt-0.5">
                      {latestConfirmation.customerName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B655D]">Fecha y hora</p>
                    <p className="font-semibold text-[#181715] tabular-nums mt-0.5">
                      {latestConfirmation.date} · {latestConfirmation.time} hrs
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B655D]">Comensales y zona</p>
                    <p className="font-semibold text-[#181715] mt-0.5">
                      {latestConfirmation.guests}{' '}
                      {latestConfirmation.guests === 1 ? 'persona' : 'personas'} ·{' '}
                      {latestConfirmation.zone}
                    </p>
                  </div>
                  {latestConfirmation.notes && (
                    <div className="sm:col-span-2 pt-2 border-t border-[#E3DFD7]">
                      <p className="text-xs text-[#6B655D]">Notas especiales</p>
                      <p className="text-[#181715] mt-0.5">{latestConfirmation.notes}</p>
                    </div>
                  )}
                </div>

                <p className="text-sm text-[#524E48]">
                  Hemos registrado tu mesa con tolerancia de 15 minutos. Si necesitas ajustar la
                  hora, contáctanos o cancela desde el panel lateral.
                </p>

                <button
                  type="button"
                  onClick={() => setLatestConfirmation(null)}
                  className="px-5 py-3 min-h-[44px] bg-[#181715] hover:bg-[#2F2D29] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Hacer otra reservación
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Date */}
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      <Calendar className="w-4 h-4 text-[#991B1B]" />
                      <span>Fecha</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={getTodayDateString()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] tabular-nums focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      <Users className="w-4 h-4 text-[#991B1B]" />
                      <span>Personas</span>
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] tabular-nums focus:outline-none focus:border-[#991B1B] cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'persona' : 'personas'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Zone */}
                  <div>
                    <label
                      htmlFor="res-zone"
                      className="block text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      Zona del restaurante
                    </label>
                    <select
                      id="res-zone"
                      value={zone}
                      onChange={(e) => setZone(e.target.value as DiningZone)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] focus:outline-none focus:border-[#991B1B] cursor-pointer"
                    >
                      {DINING_ZONES.map((z) => (
                        <option key={z.name} value={z.name}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-semibold text-[#181715] mb-2">
                    <Clock className="w-4 h-4 text-[#991B1B]" />
                    <span>Horario disponible</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const selected = time === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => setTime(slot.time)}
                          className={`px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#991B1B] bg-[#991B1B] text-white'
                              : 'border-[#E3DFD7] bg-[#F8F7F4] text-[#181715] hover:border-[#181715]'
                          }`}
                        >
                          <span className="block text-sm font-semibold tabular-nums">
                            {slot.time} hrs
                          </span>
                          <span
                            className={`block text-[11px] mt-0.5 tabular-nums ${
                              selected ? 'text-white/85' : 'text-[#6B655D]'
                            }`}
                          >
                            {slot.period} · {slot.remainingTables} mesas
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFECE6]">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Sofía Mendoza"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      Teléfono celular
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="55 1234 5678"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] tabular-nums focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-email"
                      className="block text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-notes"
                      className="block text-sm font-semibold text-[#181715] mb-1.5"
                    >
                      Ocasión especial o alergias (opcional)
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Cumpleaños, silla para bebé, alergia a nueces..."
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#F8F7F4] border border-[#E3DFD7] rounded-lg text-[#181715] placeholder:text-[#8A847A] focus:outline-none focus:border-[#991B1B]"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-[#991B1B] bg-[#991B1B]/10 px-4 py-2.5 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#6B655D]">
                    Sin cargo anticipado · Confirmación inmediata
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 min-h-[44px] bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Confirmar Mesa
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
