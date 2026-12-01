export function AboutAndFooter() {
  return (
    <>
      <section id="nosotros" className="py-16 lg:py-20 bg-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#991B1B] tracking-wide mb-2">
                Nuestra Cocina y Origen
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181715] tracking-tight text-balance">
                Maíz Criollo, Comal Caliente y Recetas Familiares
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-[#524E48] leading-relaxed">
                En El Mexicanote trabajamos directamente con productores de Tlaxcala, Oaxaca y
                Michoacán para nixtamalizar maíz azul y blanco todos los días antes de abrir.
                Nuestros moles se muelen en metate y nuestras carnes se cocinan lentamente sobre
                brasas de encino y mezquite.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#DFDBD2]">
                <div>
                  <h3 className="text-sm font-semibold text-[#181715]">Dirección</h3>
                  <p className="text-sm text-[#524E48] mt-1">
                    Calle Colima 184, Col. Roma Norte, Cuauhtémoc, CDMX
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#181715]">Horarios</h3>
                  <p className="text-sm text-[#524E48] mt-1 tabular-nums">
                    Martes a Domingo
                    <br />
                    13:00 a 23:30 hrs
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#181715]">Contacto Directo</h3>
                  <p className="text-sm text-[#524E48] mt-1 tabular-nums">
                    Tel. 55 4162 8890
                    <br />
                    hola@elmexicanote.mx
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#141413] text-[#C9C3B8] py-10 border-t border-[#2C2A27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-display text-lg font-semibold text-white">El Mexicanote</span>
            <p className="text-xs text-[#9E978D] mt-1">
              Cocina Mexicana Contemporánea · Colima 184, Roma Norte
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#menu" className="hover:text-white transition-colors">
              Menú Digital
            </a>
            <a href="#reservar" className="hover:text-white transition-colors">
              Reservar Mesa
            </a>
            <a href="#para-llevar" className="hover:text-white transition-colors">
              Pedidos para Llevar
            </a>
          </div>

          <p className="text-xs text-[#8A847A]">
            © {new Date().getFullYear()} El Mexicanote. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
