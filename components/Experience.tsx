"use client";
import { useState } from "react";
import { experienceHead as head, roles, type Role } from "@/lib/content";
import { useLanguage } from "@/contexts/LanguageContext";

const TOTAL = (head.end - head.start + 1) * 12;
const month = (v: string) => {
    const [y, m] = v.split("-").map(Number);
    return (y - head.start) * 12 + m - 1;
};

function Row({ role, open, onToggle }: { role: Role; open: boolean; onToggle: () => void }) {
    const { lang } = useLanguage();
    const from = month(role.from);
    const to = role.to ? month(role.to) + 1 : TOTAL;
    return (
        <li className={`role${open ? " is-open" : ""}${role.volunteer ? " is-volunteer" : ""}`}>
            <button type="button" aria-expanded={open} aria-controls={`role-${role.id}`} onClick={onToggle}>
                <span className="role-name">
                    <strong>{role.org}</strong>
                    <span>{role.role[lang]}</span>
                </span>
                <span className="role-track">
                    <span
                        className={`role-bar${role.to ? "" : " is-now"}`}
                        style={{ left: `${(from / TOTAL) * 100}%`, width: `${((to - from) / TOTAL) * 100}%` }}
                    />
                    <span className="role-period">{role.period[lang]}</span>
                </span>
            </button>
            <div className="role-detail" id={`role-${role.id}`} inert={!open}>
                <ul>{role.points[lang].map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
        </li>
    );
}

export default function Experience() {
    const { lang } = useLanguage();
    const [open, setOpen] = useState<string | null>("concytec");
    const years = Array.from({ length: head.end - head.start + 1 }, (_, i) => head.start + i);
    const row = (r: Role) => <Row key={r.id} role={r} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />;

    return (
        <section className="block" id="experiencia">
            <header className="block-head enter">
                <h2>{head.title[lang]}</h2>
                <p>{head.intro[lang]}</p>
            </header>
            <div className="timeline">
                <div className="timeline-years" aria-hidden="true">{years.map((y) => <span key={y}>{y}</span>)}</div>
                <ul>{roles.filter((r) => !r.volunteer).map(row)}</ul>
                <h3 className="sub">{head.volunteering[lang]}</h3>
                <ul>{roles.filter((r) => r.volunteer).map(row)}</ul>
            </div>
        </section>
    );
}
