"use client";
import { useEffect, useState } from "react";
import { ui } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
    const { lang, toggle } = useLanguage();
    const [menu, setMenu] = useState(false);
    const [light, setLight] = useState(false);
    const [current, setCurrent] = useState("");

    useEffect(() => {
        const sync = requestAnimationFrame(() => setLight(document.documentElement.dataset.theme === "light"));
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
            { rootMargin: "-35% 0px -60% 0px" },
        );
        document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
        return () => { cancelAnimationFrame(sync); io.disconnect(); };
    }, []);

    const switchTheme = () => {
        const next = light ? "dark" : "light";
        const apply = () => {
            document.documentElement.dataset.theme = next;
            localStorage.setItem("theme", next);
            setLight(next === "light");
        };
        if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(apply);
        else apply();
    };

    return (
        <header className={`nav${menu ? " is-open" : ""}`}>
            <a className="skip" href="#contenido">{ui.skip[lang]}</a>
            <div className="nav-in">
                <a className="nav-name" href="#inicio" onClick={() => setMenu(false)}>Angel Kaqui</a>
                <nav id="menu">
                    {ui.nav.map((n) => (
                        <a key={n.id} href={`#${n.id}`} aria-current={current === n.id ? "true" : undefined} onClick={() => setMenu(false)}>
                            {n.label[lang]}
                        </a>
                    ))}
                </nav>
                <div className="nav-tools">
                    <button type="button" onClick={toggle} aria-label={ui.otherLang[lang]} title={ui.otherLang[lang]}>{lang === "es" ? "EN" : "ES"}</button>
                    <button type="button" onClick={switchTheme} aria-label={(light ? ui.toDark : ui.toLight)[lang]} title={(light ? ui.toDark : ui.toLight)[lang]}>
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                            <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M9 2a7 7 0 0 1 0 14Z" fill="currentColor" />
                        </svg>
                    </button>
                    <button type="button" className="nav-menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
                        {(menu ? ui.close : ui.menu)[lang]}
                    </button>
                </div>
            </div>
        </header>
    );
}
