import Hero from '../components/sections/Hero';
import QuickTasks from '../components/home/QuickTasks';
import ServiceCategories from '../components/home/ServiceCategories';
import ExploreIsland from '../components/home/ExploreIsland';
import Municipalities from '../components/home/Municipalities';
import Hotlines from '../components/home/Hotlines';
import TodayOnIsland from '../components/home/TodayOnIsland';
import ToolsPreview from '../components/home/ToolsPreview';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Find Marinduque public services, explore its six municipalities, and look up emergency hotlines, ferry routes, and public records."
        keywords="Marinduque, province, government services, MIMAROPA, Boac, Moryonan, Moriones Lenten Rites, Balanacan Port"
      />
      <Hero />
      <QuickTasks />
      <TodayOnIsland />
      <ServiceCategories />
      <Hotlines />
      <Municipalities />
      <ExploreIsland />
      <ToolsPreview />
    </>
  );
}
