"use client";
import { useState } from "react";
import { contact, links } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
    const { lang } = useLanguage();
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(links.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${links.email}`;
        }
    };
    return (
        <section className="block contact" id="contacto">
            <h2 className="enter">{contact.title[lang]}</h2>
            <p className="enter">{contact.text[lang]}</p>
            <a className="contact-mail" href={`mailto:${links.email}`}>{links.email}</a>
            <div className="contact-row">
                <button type="button" className="btn btn-quiet" onClick={copy}>
                    <span aria-live="polite">{copied ? contact.copied[lang] : contact.copy[lang]}</span>
                </button>
                <a className="link" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="link" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="link" href={links.x} target="_blank" rel="noopener noreferrer">X</a>
            </div>
        </section>
    );
}
