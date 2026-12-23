"use client";
import { certs, educationHead as head, studies, tools } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Education() {
    const { lang } = useLanguage();
    return (
        <section className="block" id="formacion">
            <header className="block-head enter"><h2>{head.title[lang]}</h2></header>
            <div className="edu">
                <div>
                    <h3 className="sub enter">{head.studies[lang]}</h3>
                    <ul className="studies">
                        {studies.map((s) => (
                            <li key={s.org} className="enter">
                                <strong>{s.title[lang]}</strong>
                                <span>{s.org}</span>
                                <span className="note">{s.period[lang]}</span>
                            </li>
                        ))}
                    </ul>
                    <h3 className="sub enter">{head.tools[lang]}</h3>
                    <dl className="tools">
                        {tools.map((g) => (
                            <div key={g.group.es} className="enter"><dt>{g.group[lang]}</dt><dd>{g.items}</dd></div>
                        ))}
                    </dl>
                </div>
                <div>
                    <h3 className="sub enter">{head.certs[lang]}</h3>
                    <ul className="certs">
                        {certs.map((c) => (
                            <li key={c.name} className="enter"><strong>{c.name}</strong><span>{c.org}</span><time>{c.year}</time></li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
