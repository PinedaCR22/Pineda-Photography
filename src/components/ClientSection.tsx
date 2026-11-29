import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";

// Logos de clientes. "name" es el texto que leen Google y los lectores de pantalla,
// así que debe coincidir con el logo que muestra cada imagen.
const clients = [
  { name: "Fotografiarte.cr", image: "/images/clients/fotografiarte.jpg" },
  { name: "Raíces Restaurante", image: "/images/clients/raices.jpg" },
  { name: "Liceo Experimental Bilingüe de Santa Cruz", image: "/images/clients/liceo.jpg" },
  { name: "Iguana Producciones", image: "/images/clients/iguana.jpg" },
  { name: "Feria de Rodeo CADECD", image: "/images/clients/rodeo.jpg" },
  { name: "UNA Universidad Nacional", image: "/images/clients/una.jpg" },
  { name: "Ensamble Folclórico Caña Fístula", image: "/images/clients/ensamble.jpg" },
  { name: "AZUL Hotel & Retreat", image: "/images/clients/azul.jpg" },
  { name: "Asociación Folclórica Teja y Alfeñique", image: "/images/clients/asociacion.jpg" },
  { name: "Comité de Cultura", image: "/images/clients/comite.jpg" },
  { name: "Hacienda El Viejo", image: "/images/clients/hacienda.jpg" },
  { name: "Xirena", image: "/images/clients/xirena.jpg" },
  { name: "Asociación Folclórica Paso Tempisque", image: "/images/clients/paso.jpg" },
  { name: "Fiestas Típicas Nacionales Santa Cruz 2024", image: "/images/clients/paraje.jpg" },
  { name: "Producciones El Paraje", image: "/images/clients/canon.jpg" },
  { name: "Cañón de la Vieja Adventure Lodge", image: "/images/clients/adsr.jpg" },
  { name: "ADSR", image: "/images/clients/mu.jpg" },
  { name: "M*U Guanacaste", image: "/images/clients/blue.jpg" },
  { name: "Blue Magic Events", image: "/images/clients/bahia.jpg" },
  { name: "Bahía del Sol", image: "/images/clients/santacruz.jpg" },
  { name: "Asociación Clínica del dolor y Cuidados Paliativos de Santa Cruz", image: "/images/clients/paliativos.jpeg" },
  { name: "Miss Universe Puntarenas", image: "public/images/clients/mupuntarenas.jpeg" },
  { name: "Señorita Nicoya", image: "public/images/clients/Senonicoya.jpeg" },
  { name: "Futsport 506", image: "public/images/clients/futsport.jpeg" },
];

const collaborators = [
  {
    name: "Chaves Photography",
    image: "/images/Pablo (2).jpeg",
    description:
      "Ofrece una visión artística y profesional en fotografía de eventos, su enfoque busca resaltar la emoción en cada imagen, inmortalizando recuerdos con un estilo único y creativo.",
    link: "https://www.instagram.com/chaves_photography_",
    label: "Ver perfil",
  },
  {
    name: "Skyscape Adventure",
    image: "/images/Pablo (1).jpeg",
    description:
      "Captura paisajes impresionantes, aventuras extremas y experiencias inolvidables desde las alturas, mostrando la belleza del mundo desde una nueva perspectiva.",
    link: "https://skyscape-indol.vercel.app/",
    label: "Visitar sitio web",
  },
];

const half = Math.ceil(clients.length / 2);
const rows = [clients.slice(0, half), clients.slice(half)];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Eyebrow = ({ n, label }: { n: string; label: string }) => (
  <p className="mb-6 flex items-center gap-4 text-xs tracking-[0.25em] text-muted uppercase">
    <span>{n}</span>
    <span className="h-px w-10 bg-line" aria-hidden="true" />
    <span>{label}</span>
  </p>
);

const ClientSection = () => {
  return (
    <section aria-labelledby="clientes" className="overflow-hidden bg-paper pt-12 pb-20 font-body text-ink md:pt-16 md:pb-24">
      {/* Animación del desplazamiento infinito de logos */}
      <style>{`
        @keyframes pp-logos { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      `}</style>

      {/* Encabezado */}
      <div className="mx-auto mb-12 flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:mb-16 md:px-10 lg:px-14">
        <motion.div {...reveal()}>
          <Eyebrow n="03" label="Clientes" />
          <h2
            id="clientes"
            className="max-w-3xl text-[clamp(40px,5vw,72px)] leading-[0.95] font-medium tracking-[-0.035em]"
          >
            Marcas que <span className="font-display font-normal italic">confían</span> en nosotros.
          </h2>
        </motion.div>
        <motion.p {...reveal(0.1)} className="max-w-xs text-[17px] leading-relaxed text-ink/75">
          Empresas, instituciones y organizaciones con las que hemos trabajado.
        </motion.p>
      </div>

      {/* Logos: dos filas en movimiento; se pausan al pasar el mouse */}
      <div className="group flex flex-col gap-4 md:gap-6">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden motion-reduce:overflow-x-auto">
            <ul
              className={`flex w-max [animation:pp-logos_50s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none] ${
                r === 1 ? "[animation-direction:reverse]" : ""
              }`}
            >
              {/* La fila se repite dos veces para que el bucle no tenga cortes */}
              {[0, 1].map((copy) =>
                row.map((client) => (
                  <li
                    key={`${copy}-${client.image}`}
                    aria-hidden={copy === 1 || undefined}
                    className="mr-4 shrink-0 md:mr-6"
                  >
                    <img
                      src={client.image}
                      alt={copy === 1 ? "" : client.name}
                      title={client.name}
                      loading="lazy"
                      className="h-24 w-24 border border-line bg-white object-contain transition duration-500 md:h-32 md:w-32 lg:grayscale lg:hover:grayscale-0"
                    />
                  </li>
                )),
              )}
            </ul>
          </div>
        ))}
      </div>

      {/* Colaboradores */}
      <div className="mx-auto mt-24 max-w-[1440px] px-5 md:mt-32 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div {...reveal()} className="lg:col-span-4">
            <Eyebrow n="04" label="Colaboradores" />
            <h3 className="text-[clamp(34px,4vw,56px)] leading-[0.95] font-medium tracking-[-0.035em]">
              Trabajamos <span className="font-display font-normal italic">en equipo.</span>
            </h3>
          </motion.div>

          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:col-span-8">
            {collaborators.map((colab, i) => (
              <motion.li key={colab.name} {...reveal(i * 0.1)} className="bg-paper">
                <a
                  href={colab.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/colab flex h-full flex-col gap-6 p-8 transition-colors hover:bg-white md:p-10"
                >
                  <img
                    src={colab.image}
                    alt=""
                    loading="lazy"
                    className="h-20 w-20 border border-line object-cover"
                  />
                  <div className="flex flex-col gap-3">
                    <span className="text-2xl tracking-tight">{colab.name}</span>
                    <p className="leading-relaxed text-ink/75">{colab.description}</p>
                  </div>
                  <span className="mt-auto flex items-center gap-2 text-[15px] font-medium">
                    {colab.label}
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="transition-transform group-hover/colab:translate-x-0.5 group-hover/colab:-translate-y-0.5"
                    />
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ClientSection;