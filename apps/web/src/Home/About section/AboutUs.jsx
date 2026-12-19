import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import image from "../../assets/about.webp";
import texture from "../../assets/photos/marble-dark.webp";
import {
  Counter,
  ImageReveal,
  LineDraw,
  Magnetic,
  Parallax,
  Reveal,
  ScrollWords,
  Stagger,
  StaggerItem,
} from "../../motion";

const stats = [
  { value: "8+", label: "Years of craft" },
  { value: "50+", label: "Export markets" },
  { value: "1,200+", label: "Designs shipped" },
];

const AboutUs = () => {
  return (
    <section id="story" className="section bg-paper relative overflow-hidden">
      <div className="shell">
        <Reveal y={14} className="flex items-center gap-4 mb-10 md:mb-14">
          <span className="mono text-[11px] tracking-[0.2em] text-primary">[ 01 ]</span>
          <span className="block h-px w-12 bg-ink/30" />
          <span className="eyebrow">Our story</span>
        </Reveal>

        {/* Statement that inks in with the scroll */}
        <ScrollWords
          as="h2"
          className="display display-lg max-w-[1250px] !leading-[1.06]"
          text="Asios is the name synonymous with *qualitative* products at the most *competitive* prices — a manufacturer where every need is catered under *one* *umbrella.*"
        />

        <div className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          {/* Layered imagery */}
          <div className="lg:col-span-7 relative">
            <ImageReveal
              src={image}
              alt="Dark marble bathroom finished in Asios surfaces"
              parallax={40}
              className="w-full aspect-[4/3] md:aspect-[16/11]"
            />
            <Parallax offset={50} className="hidden md:block absolute -bottom-12 -right-6 lg:-right-14 w-[38%] z-10">
              <div className="group">
                <ImageReveal
                  src={texture}
                  alt=""
                  direction="left"
                  delay={0.25}
                  className="w-full aspect-square shadow-lift"
                />
              </div>
              <span className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-primary" />
              <span className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-primary" />
            </Parallax>
          </div>

          {/* Copy */}
          <div className="lg:col-span-5 lg:pb-6">
            <Reveal>
              <p className="lede mb-5">
                Our customer-centric approach made us the market leader in the building material industry.
                Clients are our most valuable asset, and we believe in providing the best to them.
              </p>
              <p className="lede mb-10">
                Creating a good living environment for you, at the best prices, is our duty.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-wrap items-center gap-8">
              <Magnetic>
                <Link to="/about" className="btn-primary">
                  About Asios <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </Magnetic>
              <Link to="/export" className="btn-link">
                View export reach <FiArrowUpRight className="arrow w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 md:mt-32">
          <LineDraw className="bg-ink/20" />
          <Stagger className="grid grid-cols-1 sm:grid-cols-3">
            {stats.map((s, i) => (
              <StaggerItem
                key={s.label}
                className={`py-8 md:py-10 sm:px-8 first:sm:pl-0 ${i > 0 ? "sm:border-l border-ink/10 border-t sm:border-t-0" : ""}`}
              >
                <div className="display text-[64px] md:text-[96px] leading-none">
                  <Counter value={s.value} />
                </div>
                <div className="eyebrow mt-4">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
          <LineDraw className="bg-ink/20" delay={0.2} />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
