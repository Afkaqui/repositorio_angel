import { Archivo } from "next/font/google";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

// Aplica el tema guardado antes de pintar, para que no parpadee
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){}`;

export default function Home() {
  return (
    <div className={`site ${archivo.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      <Navbar />
      <main id="contenido">
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
