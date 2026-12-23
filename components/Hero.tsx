"use client";
import Terrain from "@/components/Terrain";
import { hero } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
    const { lang } = useLanguage();
    return (
        <section className="hero" id="inicio">
            <Terrain />
            <div className="hero-copy">
                <h1>
                    <span className="rise"><span>Angel</span></span>{" "}
                    <span className="rise"><span>Kaqui</span></span>
                </h1>
                <p className="hero-statement">{hero.statement[lang]}</p>
                <p className="hero-now">{hero.now[lang]}</p>
                <div className="hero-actions">
                    <a className="btn" href="#proyectos">{hero.projects[lang]}</a>
                    <a className="btn btn-quiet" href="#contacto">{hero.contact[lang]}</a>
                </div>
            </div>
        </section>
    );
}
