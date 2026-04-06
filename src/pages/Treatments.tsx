import { Link } from 'react-router-dom';

export default function Treatments() {
  const treatments = [
    {
      id: 'carillas',
      title: 'Carillas de Porcelana',
      description: 'Láminas ultrafinas de cerámica de alta resistencia que se adhieren a la superficie frontal de los dientes para corregir color, forma, tamaño o longitud.',
      icon: 'clinical_notes',
      features: ['Diseño Digital Previo', 'Mínima Invasión', 'Alta Durabilidad', 'Resultados en 2 Citas']
    },
    {
      id: 'implantes',
      title: 'Implantes Dentales Guiados',
      description: 'Reemplazo de raíces dentales con titanio biocompatible. Utilizamos guías quirúrgicas 3D para una colocación exacta y recuperación rápida.',
      icon: 'biotech',
      features: ['Cirugía Sin Bisturí', 'Carga Inmediata (opcional)', 'Materiales Premium', 'Garantía Extendida']
    },
    {
      id: 'ortodoncia',
      title: 'Ortodoncia Invisible',
      description: 'Alineadores transparentes y removibles diseñados por computadora. Corrige la posición de tus dientes de forma discreta y cómoda.',
      icon: 'clear_all',
      features: ['Estética Superior', 'Removibles para Comer', 'Menos Visitas al Consultorio', 'Planificación 3D (ClinCheck)']
    },
    {
      id: 'blanqueamiento',
      title: 'Blanqueamiento Láser',
      description: 'Aclara varios tonos el color de tus dientes en una sola sesión de 45 minutos. Utilizamos geles con desensibilizantes para máximo confort.',
      icon: 'flare',
      features: ['Resultados Inmediatos', 'Seguro para el Esmalte', 'Baja Sensibilidad', 'Incluye Kit de Mantenimiento']
    },
    {
      id: 'rehabilitacion',
      title: 'Rehabilitación Oral Completa',
      description: 'Restauración integral de la boca para recuperar la función masticatoria y la estética en casos de desgaste severo o pérdida múltiple de dientes.',
      icon: 'health_and_safety',
      features: ['Enfoque Multidisciplinario', 'Restauración de la Dimensión Vertical', 'Materiales de Alta Resistencia', 'Mejora de la Calidad de Vida']
    },
    {
      id: 'periodoncia',
      title: 'Estética Periodontal',
      description: 'Tratamientos para armonizar las encías. Corrección de "sonrisa gingival" o recubrimiento de raíces expuestas mediante microcirugía plástica.',
      icon: 'spa',
      features: ['Microcirugía Mínimamente Invasiva', 'Armonización Rosa-Blanco', 'Rápida Cicatrización', 'Mejora la Salud Gingival']
    }
  ];

  return (
    <main className="pt-20">
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-3xl">
            <span className="text-primary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">PORTAFOLIO CLÍNICO</span>
            <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-on-surface tracking-tight mb-8">
              Tratamientos de <span className="italic text-tertiary">Vanguardia</span>.
            </h1>
            <p className="text-xl text-on-surface-variant font-body leading-relaxed">
              Descubre nuestra gama de servicios especializados. Cada tratamiento es ejecutado con precisión milimétrica y respaldado por la última tecnología dental.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((treatment) => (
              <div key={treatment.id} className="bg-surface-container-lowest border border-outline-variant/30 rounded-[2rem] p-8 hover:shadow-2xl transition-all group flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-white text-2xl">{treatment.icon}</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-on-surface mb-4">{treatment.title}</h3>
                <p className="text-on-surface-variant mb-8 flex-grow">{treatment.description}</p>
                <ul className="space-y-3 mb-8">
                  {treatment.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-tertiary text-sm">check_circle</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contactos" className="w-full py-3 rounded-xl border-2 border-primary text-primary font-bold text-center hover:bg-primary hover:text-white transition-colors">
                  Solicitar Información
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
