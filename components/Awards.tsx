"use client";
import { awards, awardsHead as head } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Awards() {
    const { lang } = useLanguage();
    return (
        <section className="block" id="reconocimientos">
            <header className="block-head enter">
                <h2>{head.title[lang]}</h2>
                <p>{head.intro[lang]}</p>
            </header>
            {awards.map((y) => (
                <div className="award-year" key={y.year}>
                    <h3>{y.year}</h3>
                    <ul>
                        {y.items.map((a) => (
                            <li key={a.name.es} className={`enter${a.top ? " is-top" : ""}`}>
                                <span>{a.place[lang]}</span>
                                <p>{a.name[lang]}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}
