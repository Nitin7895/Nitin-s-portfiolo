import dynamic from "next/dynamic";
import Nav from "@/components/shell/Nav";
import Hero from "@/components/sections/Hero";
import Build from "@/components/sections/Build";
import Work from "@/components/sections/Work";
import Footer from "@/components/sections/Footer";

// Below-the-fold sections load lazily (still server-rendered for SEO).
const Proof = dynamic(() => import("@/components/sections/Proof"));
const Process = dynamic(() => import("@/components/sections/Process"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const Voices = dynamic(() => import("@/components/sections/Voices"));
const About = dynamic(() => import("@/components/sections/About"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Build />
        <Work />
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
