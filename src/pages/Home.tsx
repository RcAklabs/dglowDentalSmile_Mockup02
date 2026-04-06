import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-20">
      <section className="relative overflow-hidden min-h-[921px] flex items-center bg-surface">
        <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 py-20 items-center">
          <div className="lg:col-span-6 relative z-10">
            <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">EXCELENCIA CLÍNICA & ESTÉTICA</span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-headline font-extrabold text-on-surface leading-[1.05] tracking-tighter mb-8">
              Diseño de <span className="text-primary-container">Sonrisas</span> de Alta Precisión.
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-xl mb-10 font-body leading-relaxed">
              Transformamos vidas a través de la odontología digital avanzada. Nuestro enfoque boutique combina la maestría artesanal con la tecnología biónica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contactos" className="glow-accent text-on-tertiary px-10 py-5 rounded-xl font-headline font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-tertiary-container/30 text-center">
                Reserva tu consulta VIP
              </Link>
              <div className="flex items-center gap-3 px-6 py-4 bg-surface-container-low rounded-xl">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">98% Satisfacción</span>
                  <span className="text-xs text-on-surface-variant italic">+15,000 Pacientes Felices</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <img alt="Odontología de Lujo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbj6kL9kWWgZMKTknHAdTZInpPHCSpBZw44o5zmfb2dK8Q63drl7fPeYGmKq9IQC9Hvp8UgudIje6id6g5tzYtwjgkgyXDKKiucToIRV5pRFmYCXLR52L3C91FjhU5bk7rS9VmT2q30Z4R6ATCb1BXhSMc2Ez-TduL5uK45nHsQcLeHgWPoa3MFVxD1wAckQgcrp1EkWk68xhoXk3WyBGYwV6ttTbIe_YElLR58aZEHMvV2h3e2vGQ823cynYGFV4McCmiKuVrbOJp" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-8 rounded-2xl shadow-2xl max-w-[280px]">
              <div className="flex gap-1 mb-3">
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <p className="text-sm font-medium italic text-on-surface-variant">"La atención al detalle en dglow superó todas mis expectativas. Mi nueva sonrisa es natural y radiante."</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-primary">MS</div>
                <span className="text-xs font-bold text-on-surface">Mariana Soler</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10 skew-x-[-12deg] translate-x-20"></div>
      </section>

      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">SERVICIOS EXCLUSIVOS</span>
              <h2 className="text-5xl font-headline font-extrabold text-on-surface tracking-tight">Nuestra maestría en <span className="italic text-tertiary">Smile Design</span></h2>
            </div>
            <Link to="/tratamientos" className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group">
              Ver todos los tratamientos
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-10 rounded-[2rem] hover:shadow-2xl transition-all group flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-primary-fixed flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">Diseño Digital 3D</h3>
              <p className="text-on-surface-variant mb-8 flex-grow">Visualiza el resultado final antes de empezar. Utilizamos escáneres intraorales de última generación para una precisión micrométrica.</p>
              <div className="pt-6 border-t border-outline-variant/10">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">TECNOLOGÍA BIOMIMÉTICA</span>
              </div>
            </div>
            <div className="smile-gradient p-10 rounded-[2rem] text-on-primary shadow-2xl transform md:-translate-y-6 flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-white text-3xl">clinical_notes</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-white mb-4">Carillas de Porcelana</h3>
              <p className="text-primary-fixed mb-8 flex-grow">Nuestra especialidad estrella. Restauraciones ultrafinas que imitan la translucidez y textura del esmalte natural.</p>
              <div className="pt-6 border-t border-white/10">
                <span className="text-xs font-bold text-tertiary-fixed tracking-widest uppercase">STAR SERVICE</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-[2rem] hover:shadow-2xl transition-all group flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-secondary-fixed flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-secondary text-3xl">biotech</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">Implantes Guiados</h3>
              <p className="text-on-surface-variant mb-8 flex-grow">Cirugía mínimamente invasiva con recuperación acelerada. Recupera la funcionalidad y estética de forma segura.</p>
              <div className="pt-6 border-t border-outline-variant/10">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">CIRUGÍA DE ALTA COMPLEJIDAD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <img alt="Clínica Dental" className="rounded-3xl shadow-lg mt-12" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZbCliRtytElCVBLBdi1k65vt_SfVvcgu_nWdbg2km3KVsVS6mP1t8_O1wMbc1NORBtqxKJB32lGHJpwp5aAHUbO2u28cgIk_y1Ic0CMEMA9_ap6dn6vONdTzEDiPLxBkccKEiQuoFTryXxN7sFqz3aIJbMhh1DerPdvQkf15dWk9ky2R_Pg2vg84hKKU4w4cP2bGUKkdiqzcTpEi8rHu34mGh-9IYpN0jAUKuLzUAhaZ2q0Bnh-2e5OAVlcTVhlSZXAKTs0Ikyf0Z" />
                <img alt="Doctor" className="rounded-3xl shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ_1Ksntqb58Aw22zFj22n0TM2EaW9rpDRxvdxHeF7u0n2lwKAAP0gluefLjLT7i2kqDPeJVh2-81aQwEubd-IoFcgMnqshwsqwM2jjsVec3HreStumt4k79nHDAIWfeTWRpE2ETL-V1NX_5rTdcrvDiHPxOnz_Xwlf0dPHiwbMJzvNqHNRPhfc2fnw6nzPw1eYPnkAlSmzWIOjIV7fxYUpPO7tqR5JoQ920soK9G-gOl1Bj_z8looxO-xlb8AHHYE9oT5jCzgIzEe" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-md px-8 py-6 rounded-2xl shadow-xl text-center">
                  <span className="text-4xl font-headline font-black text-primary block">12+</span>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Años de Innovación</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-5xl font-headline font-extrabold text-on-surface mb-8 tracking-tight">Donde la ciencia se encuentra con el arte.</h2>
              <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
                En dglow dental Smile, no solo arreglamos dientes; diseñamos el marco de tus emociones. Nuestra clínica boutique está equipada con las últimas innovaciones globales para garantizar que cada tratamiento sea una experiencia de bienestar.
              </p>
              <ul className="space-y-6 mb-10">
                <li className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <span className="material-symbols-outlined text-primary text-sm">check</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Odontología Sin Dolor</h4>
                    <p className="text-sm text-on-surface-variant">Protocolos de sedación consciente y anestesia computarizada.</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <span className="material-symbols-outlined text-primary text-sm">check</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">Garantía dglow</h4>
                    <p className="text-sm text-on-surface-variant">Certificado de calidad en todos nuestros materiales biocompatibles.</p>
                  </div>
                </li>
              </ul>
              <Link to="/nosotros" className="inline-block px-8 py-4 bg-surface-container-highest text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all">
                Descubre nuestras instalaciones
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-primary-container/20 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-white/5">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">¿Listo para iluminar tu sonrisa?</h2>
              <p className="text-primary-fixed text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
                Agenda hoy tu valoración inicial y obtén un escaneo 3D de cortesía para visualizar tu potencial.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/contactos" className="bg-tertiary-container text-on-tertiary px-10 py-5 rounded-xl font-headline font-bold text-lg shadow-xl shadow-black/20 hover:scale-105 transition-transform">
                  Agendar Cita Ahora
                </Link>
                <a href="https://wa.me/1234567890" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-xl font-headline font-bold text-lg hover:bg-white/20 transition-all">
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-tertiary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
    </main>
  );
}
