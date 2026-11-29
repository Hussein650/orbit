import Hero from "@/sections/Hero";
import Intro from "@/sections/Intro";
import Services from "@/sections/Services";
import Work from "@/sections/Work";
import FinalCta from "@/sections/FinalCta";
export default function Home() {
    return (<main id="home">
      <Hero />
      <Intro />
      <Services />
      <Work />
      <FinalCta />
    </main>);
}
