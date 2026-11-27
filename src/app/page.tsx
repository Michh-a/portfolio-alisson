import ContactForm from "./ContactForm";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5EBDD] text-[#292322]">
      {/* Navigation */}
      <nav className="relative z-10 flex flex-wrap items-center justify-between gap-5 border-b border-[#B89B65]/40 px-8 py-6 md:px-16">
        <a href="#" className="font-serif text-2xl text-[#651C2B]">
          AR.
        </a>

        <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs tracking-[0.15em] uppercase md:gap-x-8">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#651C2B]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center justify-between gap-12 px-8 py-16 md:px-16">
<div className="relative z-10 hidden w-full max-w-[280px] shrink-0 md:block lg:max-w-[320px]">
  <div className="rotate-2 border border-[#B89B65] bg-[#F5EBDD] p-3 shadow-xl">
    <img
      src="/alisson.jpeg"
      alt="Fotografía personal de Alisson Rodríguez"
      className="aspect-[3/4] w-full object-cover"
    />
    <p className="py-3 text-center font-serif text-lg text-[#651C2B]">
      Alisson Rodríguez
    </p>
  </div>
</div>



        {/* Decorative background */}
        <div className="pointer-events-none absolute right-[-100px] top-10 h-[500px] w-[500px] rounded-full border border-[#B89B65]/30 md:right-10">
          <div className="absolute inset-10 rounded-full border border-[#B89B65]/20" />
          <div className="absolute inset-24 rounded-full border border-[#B89B65]/20" />
          <div className="absolute inset-36 rounded-full border border-[#B89B65]/20" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <p className="mb-6 text-xs tracking-[0.35em] uppercase text-[#8B7355]">
            Personal Portfolio · 2026
          </p>

          <h1 className="font-serif text-6xl leading-[1.05] text-[#40121C] md:text-8xl">
            Alisson Michelle
            <br />
            Rodríguez Pacheco
          </h1>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px w-16 bg-[#B89B65]" />
            <p className="text-sm tracking-[0.2em] uppercase text-[#651C2B]">
              Technology · Global Perspective
            </p>
          </div>

          <p className="max-w-xl text-lg leading-8 text-[#756A61]">
            Exploring the intersection of technology, creativity and a
            global perspective. A space to document my learning,
            projects and the ideas that shape my journey.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="border border-[#651C2B] bg-[#651C2B] px-7 py-4 text-xs tracking-[0.15em] uppercase text-[#F5EBDD] transition hover:bg-[#40121C]"
            >
              Explore my work
            </a>

            <a
              href="#about"
              className="border border-[#B89B65] px-7 py-4 text-xs tracking-[0.15em] uppercase text-[#651C2B] transition hover:bg-[#B89B65]/10"
            >
              About me
            </a>
          </div>
        </div>

        {/* Decorative seal */}
        <div className="absolute bottom-12 right-12 hidden rotate-12 md:block">
          <div className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#651C2B]/40 p-3">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#B89B65] text-center text-[#651C2B]">
              <span className="text-3xl">✳</span>
              <span className="mt-2 text-[10px] tracking-[0.2em] uppercase">
                Curiosity
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase">
                Beyond borders
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section placeholders */}

      <section id="about" className="border-t border-[#B89B65]/40 px-8 py-24 md:px-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          01 · Sobre mí
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Un poco sobre mí
        </h2>

        <div className="mt-8 max-w-3xl space-y-5 text-base leading-8 text-[#756A61]">
          <p>
            Soy una persona con un gran interés por las Relaciones Internacionales
            y por comprender cómo se relacionan las naciones. Algo que me interesa es
            descubrir cómo la comunicación y la diplomacia pueden crear puentes entre 
            países, acercar diferentes perspectivas y construir relaciones.
          </p>

          <p>
            Me considero una persona curiosa, con muchas ganas de aprender cosas
            nuevas, explorar diferentes áreas y seguir desarrollándome tanto
            personal como profesionalmente.
          </p>

          <p>
            Además, mi formación en el programa ¡Supérate!, me ha permitido 
            adquirir nuevos conocimientos y fortalecer mis habilidades, 
            brindándome herramientas para afrontar nuevos retos y continuar
            creciendo.
          </p>
        </div>
      </section>



      <section id="experience" className="border-t border-[#B89B65]/40 bg-[#EFE4D3] px-8 py-24 md:px-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          02 · Trayectoria
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Experiencias y logros
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-[#756A61]">
          Cada experiencia ha sido una oportunidad para aprender, colaborar
          y descubrir nuevas áreas de interés.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">
              2024-2026 · Formación académica
            </span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">
              ¡Supérate! · Fundación Frech
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Formación complementaria que me permitió fortalecer mis conocimientos,
              desarrollar habilidades personales y profesionales, y ampliar mi
              perspectiva sobre nuevas oportunidades académicas y laborales.
            </p>
          </article>

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">2025-2026 · Tecnología</span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">Expo de Logros & ExpoTech · Kiroo</h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Desarrollo de un proyecto en equipo enfocado en ayudar a conductores primerizos.
            </p>
          </article>

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">2024 · Proyecto</span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">Hackathon · VitalMentis</h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Participé en una hackathon, liderando el desarrollo de una propuesta innovadora en salud mental y educación.
            </p>
          </article>

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">2025 · Diplomacia</span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">MUN For Everyone · ESEN</h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Participación en una simulación de Modelo de Naciones Unidas, acercándome al diálogo y los asuntos internacionales.
            </p>
          </article>

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">2025 · Logro académico</span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">Gold TOEIC</h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Reconocimiento Gold obtenido en el examen TOEIC Listening & Reading por mi desempeño en inglés.
            </p>
          </article>

          <article className="border border-[#B89B65]/50 bg-[#F5EBDD] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-xs tracking-widest uppercase text-[#8B7355]">2024 · Voluntariado</span>
            <h3 className="mt-4 font-serif text-2xl text-[#651C2B]">Colecta de TECHO</h3>
            <p className="mt-3 text-sm leading-7 text-[#756A61]">
              Participación en una colecta solidaria, contribuyendo a una iniciativa de construir viviendas a comunidades vulnerables.
            </p>
          </article>

        </div>
        </section>


      <section id="projects" className="border-t border-[#B89B65]/40 px-8 py-24 md:px-16">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          03 · Projects
        </p>
        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Selected projects
        </h2>
      </section>


      <section id="skills" className="border-t border-[#B89B65]/40 bg-[#F1E7D8] px-8 py-24 md:px-16"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          04 · Habilidades
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Conocimientos y habilidades
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#756A61]">
          Herramientas y capacidades que forman parte de mi desarrollo
          académico y personal.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">

          <article className="bg-[#F8F0E5] p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
            <span className="font-serif text-4xl text-[#B89B65]">01</span>
            <h3 className="mt-3 font-serif text-2xl text-[#651C2B]">
              Idiomas
            </h3>
            <p className="mt-4 text-base text-[#756A61]">
              Inglés
            </p>
          </article>

          <article className="bg-[#F8F0E5] p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
            <span className="font-serif text-4xl text-[#B89B65]">02</span>
            <h3 className="mt-3 font-serif text-2xl text-[#651C2B]">
              Herramientas digitales
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#B89B65]/60 px-4 py-2 text-sm text-[#756A61]">
                Microsoft Office
              </span>
              <span className="rounded-full border border-[#B89B65]/60 px-4 py-2 text-sm text-[#756A61]">
                Excel Expert · Certificada
              </span>
            </div>
          </article>

          <article className="bg-[#F8F0E5] p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
            <span className="font-serif text-4xl text-[#B89B65]">03</span>
            <h3 className="mt-3 font-serif text-2xl text-[#651C2B]">
              Tecnología y datos
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {["SQL", "HTML", "CSS", "Power BI · Básico"].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#B89B65]/60 px-4 py-2 text-sm text-[#756A61]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="bg-[#F8F0E5] p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
            <span className="font-serif text-4xl text-[#B89B65]">04</span>
            <h3 className="mt-3 font-serif text-2xl text-[#651C2B]">
              Habilidades personales
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Adaptabilidad",
                "Pensamiento analítico",
                "Perseverancia",
                "Creatividad",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#B89B65]/60 px-4 py-2 text-sm text-[#756A61]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>

        </div>
      </section>


      <section id="education" className="border-t border-[#B89B65]/40 px-8 py-24 md:px-16"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          05 · Formación
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Educación y formación
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#756A61]">
          Mi recorrido académico y las experiencias de aprendizaje que han
          contribuido a mi crecimiento.
        </p>

        <div className="mt-12 max-w-3xl space-y-10">

          <article className="relative border-l-2 border-[#B89B65] pl-8">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#651C2B]" />
            <p className="text-xs tracking-widest uppercase text-[#8B7355]">
              Bachillerato · 2025-2026
            </p>

            <h3 className="mt-2 font-serif text-2xl text-[#651C2B]">
              Complejo Educativo Católico "Fray Martín de Porres"
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#756A61]">
              Formación académica de educación media.
            </p>
          </article>

          <article className="relative border-l-2 border-[#B89B65] pl-8">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#651C2B]" />
            <p className="text-xs tracking-widest uppercase text-[#8B7355]">
              Formación complementaria · 2024-2026
            </p>
            <h3 className="mt-2 font-serif text-2xl text-[#651C2B]">
              Programa ¡Supérate! · Fundación Frech
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#756A61]">
              Programa de formación en inglés, informática y desarrollo
              de habilidades personales y profesionales.
            </p>
            <p className="mt-3 text-sm font-medium text-[#8B7355]">
              Diplomado ¡Supérate!
            </p>
          </article>

          <article className="relative border-l-2 border-[#B89B65] pl-8">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-[#651C2B]" />
            <p className="text-xs tracking-widest uppercase text-[#8B7355]">
              Formación adicional · 2025
            </p>
            <h3 className="mt-2 font-serif text-2xl text-[#651C2B]">
              Excel Expert (MOS-211)
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#756A61]">
              Certificación en el uso avanzado de Microsoft Excel.
            </p>
          </article>

        </div>
      </section>


      <section
        id="contact"
        className="border-t border-[#B89B65]/40 bg-[#F1E7D8] px-8 py-24 md:px-16"
      >
        <p className="text-xs tracking-[0.3em] uppercase text-[#8B7355]">
          06 · Contacto
        </p>

        <h2 className="mt-4 font-serif text-4xl text-[#40121C]">
          Hablemos
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#756A61]">
          Si quieres ponerte en contacto conmigo, compartir una idea o conversar
          sobre alguna oportunidad, puedes escribirme mediante este formulario.
        </p>

        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-[#B89B65]/40 px-8 py-8 text-center text-xs tracking-wider text-[#756A61] md:px-16">
        © 2026 Alisson Rodríguez · Made with curiosity.
      </footer>
    </main>
  );
}
