import { About } from "@/components/About";
import { Backdrop } from "@/components/Backdrop";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Study } from "@/components/Study";
import World from "@/components/World";

export default function Page() {
  return (
    <>
      <Backdrop />
      <World />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Study />
        <Projects />
        <Skills />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
