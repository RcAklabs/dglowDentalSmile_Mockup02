export default function SocialResponsibility() {
  return (
    <main className="pt-20">
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">COMPROMISO COMUNITARIO</span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight mb-8">
              Devolviendo sonrisas a <span className="italic text-tertiary">nuestra comunidad</span>.
            </h1>
            <p className="text-xl text-on-surface-variant font-body leading-relaxed">
              En dglow dental Smile, creemos que el acceso a la salud bucal es un derecho fundamental. Nuestro programa de responsabilidad social busca impactar positivamente en sectores vulnerables.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-6">Programa "Sonrisas Brillantes"</h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                Anualmente, destinamos un porcentaje de nuestros ingresos y horas de trabajo pro-bono para brindar atención odontológica integral a niños de escasos recursos en la región.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1">volunteer_activism</span>
                  <div>
                    <strong className="text-on-surface block">Atención Gratuita</strong>
                    <span className="text-on-surface-variant text-sm">Tratamientos preventivos y restaurativos sin costo.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary mt-1">school</span>
                  <div>
                    <strong className="text-on-surface block">Educación Bucal</strong>
                    <span className="text-on-surface-variant text-sm">Talleres en escuelas públicas sobre higiene dental.</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-primary-container/20 rounded-[2rem] p-12 text-center border border-primary/10">
                <span className="text-6xl font-headline font-black text-primary block mb-2">+500</span>
                <span className="text-lg font-bold text-on-surface-variant">Niños Atendidos en 2023</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-tertiary-container/20 rounded-[2rem] p-12 text-center border border-tertiary/10">
                <span className="material-symbols-outlined text-6xl text-tertiary mb-4">eco</span>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">Clínica Eco-Friendly</h3>
                <p className="text-on-surface-variant">Comprometidos con el medio ambiente.</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-6">Sostenibilidad Ambiental</h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                Nuestra clínica opera bajo estrictos protocolos de sostenibilidad para minimizar nuestro impacto ecológico.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check</span>
                  Odontología 100% digital (Cero uso de papel y plásticos de impresión).
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check</span>
                  Gestión responsable de residuos biológicos y químicos.
                </li>
                <li className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">check</span>
                  Iluminación LED de bajo consumo y equipos de alta eficiencia energética.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
