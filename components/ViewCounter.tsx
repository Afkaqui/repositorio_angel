"use client";
import { useEffect, useState } from "react";
import { contact } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ViewCounter() {
    const [count, setCount] = useState<number | null>(null);
    const { lang } = useLanguage();

    useEffect(() => {
        const key = "visited_afkaqui";
        const alreadyCounted = sessionStorage.getItem(key);
        // En local solo se lee: así las pruebas no inflan el contador real
        const method = alreadyCounted || process.env.NODE_ENV === "development" ? "GET" : "POST";
        fetch("/api/views", { method })
            .then((r) => r.json())
            .then((d) => {
                if (!d.ok) return; // BD caída: no se muestra el contador
                setCount(d.count);
                if (method === "POST") sessionStorage.setItem(key, "1");
            })
            .catch(() => {});
    }, []);

    if (count === null) return null;
    return <span>{count.toLocaleString(lang === "es" ? "es-PE" : "en-US")} {contact.visits[lang]}</span>;
}
