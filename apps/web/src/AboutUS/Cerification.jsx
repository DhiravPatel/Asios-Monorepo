import { Reveal, SectionHeading, Stagger, StaggerItem } from "../motion";
import iso from "../assets/ISO.png";
import REX from "../assets/REX.png";
import fieo from "../assets/fieo.png";
import cc from "../assets/cc.png";

const certifications = [
  {
    img: iso,
    code: "ISO",
    title: "ISO 9001:2015",
    description:
      "Certified under the ISO 9001:2015 quality management system — meeting the highest standards of quality management.",
  },
  {
    img: REX,
    code: "REX",
    title: "Registered Exporter",
    description:
      "We simplify trade procedures and ensure our products benefit from preferential tariff treatment in partner countries.",
  },
  {
    img: fieo,
    code: "FIEO",
    title: "Federation Membership",
    description: "A symbol of our dedication to promoting Indian exports on a global scale.",
  },
  {
    img: cc,
    code: "CE",
    title: "European Conformity",
    description:
      "Our products carry the CE mark, indicating compliance with European Union directives and regulations.",
  },
];

const Cerification = ({ index = "06" }) => {
  return (
    <section className="section bg-paper relative overflow-hidden">
      <div className="absolute inset-0 tile-grid opacity-50 pointer-events-none" />
      <div className="relative shell">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 md:mb-20 items-end">
          <SectionHeading
            className="lg:col-span-8"
            index={index}
            eyebrow="Credentials"
            title={
              <>
                Certified at every <em className="display-italic text-primary">standard.</em>
              </>
            }
          />
          <Reveal delay={0.2} className="lg:col-span-4 flex lg:justify-end">
            <span className="mono text-[11px] tracking-[0.22em] uppercase text-sand-500">
              {String(certifications.length).padStart(2, "0")} credentials on file
            </span>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/10" stagger={0.1}>
          {certifications.map((c, i) => (
            <StaggerItem key={c.code} className="h-full">
              <article className="group relative h-full p-8 lg:p-10 border-b border-r border-ink/10 bg-paper flex flex-col overflow-hidden transition-colors duration-700 ease-editorial hover:bg-white">
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-6 display text-[110px] leading-none text-outline-dark opacity-50 select-none pointer-events-none transition-all duration-700 ease-editorial group-hover:opacity-100 group-hover:-translate-y-2"
                >
                  {c.code}
                </span>
                <div className="relative flex items-start justify-between mb-10">
                  <div className="h-20 flex items-center">
                    <img
                      src={c.img}
                      alt={c.title}
                      loading="lazy"
                      className="h-full w-auto max-w-[150px] object-contain transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <span className="mono text-[11px] tracking-[0.2em] text-sand-400 group-hover:text-primary transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="relative display text-[26px] md:text-[28px] leading-tight mb-3">{c.title}</h3>
                <p className="relative text-[14.5px] text-sand-600 leading-[1.8] mb-16">{c.description}</p>
                <span className="relative mt-auto block h-px w-8 bg-ink/25 group-hover:w-full group-hover:bg-primary transition-all duration-700 ease-editorial" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Cerification;
