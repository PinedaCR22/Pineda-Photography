import { motion } from "motion/react";

// Reconocimientos, del más reciente al más antiguo.
// Para agregar uno nuevo, suma un objeto al inicio de la lista.
const achievements = [
    {
    year: "2022",
    title: "Las 7 maravillas de Guanacaste",
    organizer: "Guanacaste Airport",
    award: "Ganador · Categoría Cultura",
    image: "/images/AEROPUERTO.jpg",
    alt: "Anuncio de la fotografía ganadora del concurso Las 7 maravillas de Guanacaste",
    description:
      "Concurso realizado por el Guanacaste Airport en el año 2022, esta fotografía fue seleccionada por un jurado entre las 7 finalistas, por lo que sería una de las publicadas en redes sociales del aeropuerto y tiempo despues ganadora por mayor cantidad de votos.",
  },
  {
    year: "2023",
    title: "Europa por mi lente",
    organizer: "Unión Europea",
    award: "Ganador · «Amor de Antaño»",
    image: "/images/EUROPA.jpg",
    alt: "Entrega del premio del concurso Europa por mi lente de la Unión Europea",
    description:
      "Este concurso realizado en el año 2023 consistió en la elaboración de alguna fotografía que relacione la cultura europea con la costarricense, la fotografía realizada en ese entonces llamada Amor de Antaño sería una de las ganadoras del concurso y fue mediante la votación de un jurado calificador.",
  },
  {
    year: "2024",
    title: "Festival del Océano y Fotografía Ambiental y Turística",
    organizer: "Festival del Océano La Cruz · UNA Sede Regional Chorotega",
    award: "Primer lugar en 2 concursos",
    image: "/images/OCEANO.jpg",
    alt: "Fotografía aérea de olas rompiendo en la costa, ganadora del primer lugar",
    description:
      "Esta fotografía obtuvo el primer lugar en 2 concursos, en el organizado por el festival del oceano La Cruz 2024 y en el concurso fotografía ambiental y turística 2024 organizado por la carrera de turísmo de la Universidad Nacional Sede Regional Chorotega, ambos premios se dieron mediante la votación de un jurado calificador.",
  },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const LogrosSection = () => {
  return (
    <section aria-labelledby="logros" className="bg-paper pt-12 font-body text-ink md:pt-16">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Encabezado */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <motion.div {...reveal()}>
            <p className="mb-6 flex items-center gap-4 text-xs tracking-[0.25em] text-muted uppercase">
              <span>05</span>
              <span className="h-px w-10 bg-line" aria-hidden="true" />
              <span>Reconocimientos</span>
            </p>
            <h2
              id="logros"
              className="max-w-3xl text-[clamp(40px,5vw,72px)] leading-[0.95] font-medium tracking-[-0.035em]"
            >
              Fotografías <span className="font-display font-normal italic">premiadas.</span>
            </h2>
          </motion.div>
          <motion.p {...reveal(0.1)} className="max-w-xs text-[17px] leading-relaxed text-ink/75">
            Concursos en los que nuestro trabajo fue elegido por jurados y por el público.
          </motion.p>
        </div>

        {/* Lista de reconocimientos: la foto alterna de lado en computadora */}
        <ol className="border-t border-ink">
          {achievements.map((item, i) => (
            <motion.li
              key={item.title}
              {...reveal(0.05)}
              className="grid gap-8 border-b border-line py-10 last:border-b-0 md:py-14 lg:grid-cols-12 lg:items-center lg:gap-16"
            >
              <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-square w-full max-w-md object-cover lg:max-w-none"
                />
              </div>

              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                <div className="mb-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <span className="font-display text-5xl italic md:text-6xl">{item.year}</span>
                  <span className="text-sm text-muted">{item.organizer}</span>
                </div>
                <h3 className="text-[clamp(28px,3.2vw,44px)] leading-[1.05] font-medium tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-4 inline-block border border-ink px-3 py-1.5 text-xs tracking-[0.15em] uppercase">
                  {item.award}
                </p>
                <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default LogrosSection;