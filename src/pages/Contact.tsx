export default function Contact() {
  return (
    <main className="pt-20">
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">CONTACTO VIP</span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight mb-8">
              Inicia tu <span className="italic text-tertiary">transformación</span>.
            </h1>
            <p className="text-xl text-on-surface-variant font-body leading-relaxed">
              Estamos listos para escucharte. Agenda tu valoración inicial y da el primer paso hacia la sonrisa que siempre has deseado.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-headline font-bold text-on-surface mb-8">Envíanos un mensaje</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-bold text-on-surface mb-2">Nombre</label>
                    <input type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-bold text-on-surface mb-2">Apellidos</label>
                    <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Tus apellidos" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-on-surface mb-2">Correo Electrónico</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="tu@email.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-on-surface mb-2">Teléfono</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="(55) 1234 5678" />
                </div>
                <div>
                  <label htmlFor="interest" className="block text-sm font-bold text-on-surface mb-2">Tratamiento de Interés</label>
                  <select id="interest" className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    <option value="">Selecciona una opción</option>
                    <option value="carillas">Carillas de Porcelana</option>
                    <option value="implantes">Implantes Dentales</option>
                    <option value="ortodoncia">Ortodoncia Invisible</option>
                    <option value="blanqueamiento">Blanqueamiento Láser</option>
                    <option value="otro">Otro / Valoración General</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-on-surface mb-2">Mensaje (Opcional)</label>
                  <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="¿Cómo podemos ayudarte?"></textarea>
                </div>
                <button type="button" className="w-full bg-primary text-on-primary font-bold py-4 rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-lg shadow-primary/20">
                  Enviar Solicitud
                </button>
              </form>
            </div>

            <div className="space-y-12 lg:pl-12">
              <div>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-6">Información de Contacto</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">Nuestra Clínica</h4>
                      <p className="text-on-surface-variant">Av. de la Innovación 450, Piso 12<br />Col. Valle Oriente, San Pedro Garza García<br />N.L., México 66269</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">call</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">Teléfonos</h4>
                      <p className="text-on-surface-variant">Clínica: +52 (81) 1234 5678<br />Urgencias: +52 (81) 8765 4321</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">schedule</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">Horarios de Atención</h4>
                      <p className="text-on-surface-variant">Lunes a Viernes: 9:00 AM - 7:00 PM<br />Sábados: 9:00 AM - 2:00 PM<br />Domingos: Cerrado</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container p-8 rounded-[2rem]">
                <h4 className="font-headline font-bold text-on-surface mb-4">Atención a Pacientes Foráneos</h4>
                <p className="text-on-surface-variant text-sm mb-6">
                  Contamos con un servicio de <em>Concierge Dental</em> para pacientes que nos visitan de otras ciudades o países. Te ayudamos con la logística de tu viaje, hospedaje y traslados.
                </p>
                <button className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  Conoce más sobre este servicio
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
