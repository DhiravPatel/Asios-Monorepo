import Banner from "./Slider";
import MaterialBand from "./MaterialBand";
import AboutUs from "./About section/AboutUs";
import OurProfile from "./OurProfile";
import Portfolio from "./Portfolio";
import CraftProcess from "./CraftProcess";
import WhyChooseUs from "./WhyChooseUs";
import ExportSection from "./ExportSection";
import ErrorBoundary from "./ErrorBoundaries";

const Home = () => {
  return (
    <main className="relative">
      <ErrorBoundary>
        <Banner />
        <MaterialBand />
        <AboutUs />
        <Portfolio />
        <OurProfile />
        <CraftProcess />
        <WhyChooseUs />
        <ExportSection />
      </ErrorBoundary>
    </main>
  );
};

export default Home;
