export default function About() {
  return (
    <main className="pt-20">
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">NUESTRA HISTORIA</span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight mb-8">
              Más que una clínica, un <span className="italic text-tertiary">estudio de arte dental</span>.
            </h1>
            <p className="text-xl text-on-surface-variant font-body leading-relaxed">
              Fundada en 2012, dglow dental Smile nació con una visión clara: desterrar el miedo al dentista y elevar la odontología a una experiencia de lujo, confort y precisión absoluta.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <img alt="Equipo Médico" className="rounded-[2rem] shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ_1Ksntqb58Aw22zFj22n0TM2EaW9rpDRxvdxHeF7u0n2lwKAAP0gluefLjLT7i2kqDPeJVh2-81aQwEubd-IoFcgMnqshwsqwM2jjsVec3HreStumt4k79nHDAIWfeTWRpE2ETL-V1NX_5rTdcrvDiHPxOnz_Xwlf0dPHiwbMJzvNqHNRPhfc2fnw6nzPw1eYPnkAlSmzWIOjIV7fxYUpPO7tqR5JoQ920soK9G-gOl1Bj_z8looxO-xlb8AHHYE9oT5jCzgIzEe" />
            </div>
            <div>
              <h2 className="text-4xl font-headline font-bold text-on-surface mb-6">El Director Médico</h2>
              <p className="text-lg text-on-surface-variant mb-6 leading-relaxed">
                El Dr. Alejandro Gómez, especialista en Prostodoncia y Odontología Estética Avanzada, lidera un equipo multidisciplinario de expertos. Con formación en las instituciones más prestigiosas a nivel global, su enfoque se centra en la biomimética: restaurar la función y estética copiando la naturaleza.
              </p>
              <div className="bg-surface-container p-6 rounded-2xl border-l-4 border-primary">
                <p className="italic text-on-surface-variant font-medium">"Cada sonrisa que diseñamos es una firma personal. No hacemos dientes en serie, esculpimos obras de arte únicas para cada rostro."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-headline font-bold mb-6">Nuestros Valores Core</h2>
            <p className="text-primary-fixed text-lg">Los pilares que sostienen nuestra práctica diaria y garantizan resultados excepcionales.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-tertiary-fixed mb-6">diamond</span>
              <h3 className="text-xl font-bold mb-4">Excelencia Sin Compromisos</h3>
              <p className="text-primary-fixed">Utilizamos exclusivamente materiales premium y laboratorios certificados internacionalmente.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-tertiary-fixed mb-6">psychology</span>
              <h3 className="text-xl font-bold mb-4">Innovación Constante</h3>
              <p className="text-primary-fixed">Invertimos continuamente en tecnología de punta para diagnósticos precisos y tratamientos indoloros.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <span className="material-symbols-outlined text-4xl text-tertiary-fixed mb-6">favorite</span>
              <h3 className="text-xl font-bold mb-4">Empatía Clínica</h3>
              <p className="text-primary-fixed">Escuchamos tus necesidades y diseñamos planes de tratamiento que se adaptan a tu estilo de vida.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
