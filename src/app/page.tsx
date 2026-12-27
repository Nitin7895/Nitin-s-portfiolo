import Nav from "@/components/shell/Nav";
import Hero from "@/components/sections/Hero";
import Build from "@/components/sections/Build";
import Work from "@/components/sections/Work";
import Footer from "@/components/sections/Footer";
import Proof from "@/components/sections/Proof";
import Process from "@/components/sections/Process";
import Skills from "@/components/sections/Skills";
import Voices from "@/components/sections/Voices";
import About from "@/components/sections/About";
import Workflows from "@/components/sections/Workflows";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Build />
        <Work />
        <Workflows />
        <Proof />
        <Process />
        <Skills />
        <Voices />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
