"use client";
import { useEffect, useRef, useState } from "react";
import Schematic from "@/components/Schematic";
import { featured, otherProjects, projectsHead as head } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Projects() {
    const { lang } = useLanguage();
    const [active, setActive] = useState(0);
    const list = useRef<HTMLDivElement>(null);

    // El esquema fijo cambia según el proyecto que cruza el centro de la pantalla
    useEffect(() => {
        const items = list.current?.querySelectorAll<HTMLElement>("[data-index]");
        if (!items) return;
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index)); }),
            { rootMargin: "-48% 0px -48% 0px" },
        );
        items.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <section className="block" id="proyectos">
            <header className="block-head enter">
                <h2>{head.title[lang]}</h2>
                <p>{head.intro[lang]}</p>
            </header>

            <div className="stage">
                <div className="stage-view">
                    <div className="stage-panel">
                        {featured.map((p, i) => <Schematic key={p.id} kind={p.id} on={i === active} />)}
                        <p className="stage-caption" key={active + lang}>{featured[active].caption[lang]}</p>
                    </div>
                </div>
                <div className="stage-list" ref={list}>
                    {featured.map((p, i) => (
                        <article key={p.id} data-index={i} className={i === active ? "is-active" : undefined}>
                            <figure className="stage-inline">
                                <Schematic kind={p.id} on={i === active} />
                                <figcaption>{p.caption[lang]}</figcaption>
                            </figure>
                            <p className="field">{p.field[lang]}</p>
                            <h3>{p.name}</h3>
                            <p>{p.text[lang]}</p>
                            <p className="result">{p.result[lang]}</p>
                            <p className="tech">{head.built[lang]} {p.tech}.</p>
                            {p.url && <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">{head.visit[lang]}</a>}
                        </article>
                    ))}
                </div>
            </div>

            <h3 className="sub enter">{head.more[lang]}</h3>
            <ul className="others">
                {otherProjects.map((p) => (
                    <li key={p.name} className="enter">
                        <h4>{p.url ? <a className="link" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</h4>
                        <p>{p.text[lang]}</p>
                        <p className="note">{p.note[lang]}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}
