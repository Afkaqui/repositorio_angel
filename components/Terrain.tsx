"use client";
import { useEffect, useRef, useState } from "react";
import { hero, places } from "@/lib/content";
import { PERU } from "@/lib/peru";
import { useLanguage } from "@/contexts/LanguageContext";

/* Mapa del Perú con costa, sierra y selva. El contorno y las ciudades están en su
   posición geográfica real; el relieve es una versión estilizada. */

const VIEW = { lon0: -81.4, lon1: -68.6, lat0: 0.1, lat1: -18.5 };
const LEVELS = 9;

// Eje de la cordillera, de norte a sur (lon, lat)
const RIDGE: [number, number][] = [
    [-79.6, -2], [-78.6, -6], [-77.5, -9.1], [-76.2, -10.9], [-75, -12.4], [-72.4, -14], [-70.4, -15.6], [-68, -19],
];

// Conexiones entre ciudades (índices de `places`)
const ROUTES: [string, string][] = [
    ["cusco", "lima"], ["huanuco", "pasco"], ["pasco", "lima"], ["pucallpa", "huanuco"], ["trujillo", "lima"],
];

function hash(x: number, y: number) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
}
function noise(x: number, y: number) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = x - xi, v = y - yi;
    const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
    const top = hash(xi, yi) * (1 - a) + hash(xi + 1, yi) * a;
    const bottom = hash(xi, yi + 1) * (1 - a) + hash(xi + 1, yi + 1) * a;
    return top * (1 - b) + bottom * b;
}
const fbm = (x: number, y: number) =>
    noise(x, y) * 0.55 + noise(x * 2.1 + 9, y * 2.1 + 4) * 0.28 + noise(x * 4.3 + 2, y * 4.3 + 7) * 0.17;

function relief(lon: number, lat: number) {
    let best = Infinity;
    let east = false;
    for (let i = 0; i < RIDGE.length - 1; i++) {
        const [ax, ay] = RIDGE[i], [bx, by] = RIDGE[i + 1];
        const dx = bx - ax, dy = by - ay;
        const k = Math.max(0, Math.min(1, ((lon - ax) * dx + (lat - ay) * dy) / (dx * dx + dy * dy)));
        const d = Math.hypot(lon - ax - dx * k, lat - ay - dy * k);
        if (d < best) {
            best = d;
            east = dx * (lat - ay) - dy * (lon - ax) > 0;
        }
    }
    // La vertiente del Pacífico cae más rápido que la amazónica
    const spread = east ? 1.75 : 1.05;
    const n = fbm(lon * 1.15 + 40, lat * 1.15 + 40);
    return { v: Math.exp(-((best / spread) ** 2)) * (0.45 + 0.95 * n) + (east ? 0.1 * n : 0), east };
}

const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const parse = (v: string) => v.trim().split(/\s+/).map(Number);

interface Frame { x: number; y: number; scale: number; h: number; }

/** Rectángulo del mapa dentro del lienzo: a la derecha en escritorio, completo en móvil. */
function frameFor(w: number, h: number): Frame {
    const wide = w >= 900;
    const x0 = wide ? w * 0.47 : w * 0.04;
    const x1 = wide ? w * 0.97 : w * 0.96;
    const y0 = wide ? 84 : 8;
    const y1 = wide ? h - 104 : h - 72;
    const lonSpan = VIEW.lon1 - VIEW.lon0, latSpan = VIEW.lat0 - VIEW.lat1;
    const scale = Math.min((x1 - x0) / lonSpan, (y1 - y0) / latSpan);
    return { x: (x0 + x1 - lonSpan * scale) / 2, y: (y0 + y1 - latSpan * scale) / 2, scale, h };
}

export default function Terrain() {
    const { lang } = useLanguage();
    const box = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);
    const [frame, setFrame] = useState<Frame | null>(null);
    const [active, setActive] = useState(0);
    const [held, setHeld] = useState(false);
    const activeRef = useRef(0);
    useEffect(() => { activeRef.current = active; }, [active]);

    // Recorre las ciudades hasta que la persona elige una
    useEffect(() => {
        if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = setInterval(() => setActive((i) => (i + 1) % places.length), 3600);
        return () => clearInterval(id);
    }, [held]);

    useEffect(() => {
        const el = box.current, cv = canvas.current;
        const ctx = cv?.getContext("2d");
        if (!el || !cv || !ctx) return;

        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        let w = 0, h = 0, cols = 0, rows = 0, cell = 10;
        let base = new Float32Array(0), field = new Float32Array(0);
        let fr: Frame = { x: 0, y: 0, scale: 1, h: 0 };
        let low = [0, 0, 0], high = [0, 0, 0], accent = [0, 0, 0];
        let coast = [0, 0, 0], sierra = [0, 0, 0], jungle = [0, 0, 0];
        let east = new Uint8Array(0), country = new Path2D();
        const tint = document.createElement("canvas"); // color de cada región
        const pointer = { x: -999, y: -999, power: 0, goal: 0 };
        let raf = 0, last = 0, start = 0, visible = true;

        const readColors = () => {
            const s = getComputedStyle(el);
            low = parse(s.getPropertyValue("--contour-low"));
            high = parse(s.getPropertyValue("--contour-high"));
            accent = parse(s.getPropertyValue("--contour-route"));
            coast = parse(s.getPropertyValue("--coast"));
            sierra = parse(s.getPropertyValue("--sierra"));
            jungle = parse(s.getPropertyValue("--jungle"));
        };

        const paint = () => {
            tint.width = cols;
            tint.height = rows;
            const t = tint.getContext("2d");
            if (!t || !cols || !rows) return;
            const img = t.createImageData(cols, rows);
            for (let i = 0; i < base.length; i++) {
                const k = Math.max(0, Math.min(1, (base[i] - 0.12) / 0.42));
                const rgb = mix(east[i] ? jungle : coast, sierra, k * k * (3 - 2 * k));
                img.data.set([rgb[0], rgb[1], rgb[2], 255], i * 4);
            }
            t.putImageData(img, 0, 0);
        };

        const resize = () => {
            w = el.clientWidth;
            h = el.clientHeight;
            const dpr = Math.min(devicePixelRatio || 1, 2);
            cv.width = w * dpr;
            cv.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            fr = frameFor(w, h);
            setFrame(fr);
            cell = 5;
            cols = Math.ceil(((VIEW.lon1 - VIEW.lon0) * fr.scale) / cell) + 1;
            rows = Math.ceil(((VIEW.lat0 - VIEW.lat1) * fr.scale) / cell) + 1;
            base = new Float32Array(cols * rows);
            field = new Float32Array(cols * rows);
            east = new Uint8Array(cols * rows);
            for (let r = 0; r < rows; r++)
                for (let c = 0; c < cols; c++) {
                    const spot = relief(VIEW.lon0 + (c * cell) / fr.scale, VIEW.lat0 - (r * cell) / fr.scale);
                    base[r * cols + c] = spot.v;
                    east[r * cols + c] = spot.east ? 1 : 0;
                }
            country = new Path2D();
            PERU.forEach(([lon, lat], i) => {
                const x = fr.x + (lon - VIEW.lon0) * fr.scale, y = fr.y + (VIEW.lat0 - lat) * fr.scale;
                if (i) country.lineTo(x, y); else country.moveTo(x, y);
            });
            country.closePath();
            paint();
        };

        const at = (id: string) => {
            const p = places.find((q) => q.id === id)!;
            return [fr.x + (p.lon - VIEW.lon0) * fr.scale, fr.y + (VIEW.lat0 - p.lat) * fr.scale];
        };

        const draw = (time: number) => {
            const rise = still ? 1 : 1 - Math.pow(1 - Math.min(1, time / 2400), 4);
            const s = time / 1000;
            pointer.power += (pointer.goal - pointer.power) * 0.08;
            const reach = 2 * (fr.scale * 0.95) ** 2;

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const i = r * cols + c;
                    const x = fr.x + c * cell, y = fr.y + r * cell;
                    let v = base[i] * rise;
                    if (v > 0.02 && !still) v += 0.022 * Math.sin(x * 0.012 + s * 0.5) * Math.cos(y * 0.014 - s * 0.38);
                    if (pointer.power > 0.01) {
                        const dx = x - pointer.x, dy = y - pointer.y;
                        v += pointer.power * 0.34 * Math.exp(-(dx * dx + dy * dy) / reach);
                    }
                    field[i] = v;
                }
            }

            const paths = Array.from({ length: LEVELS }, () => new Path2D());
            const stepV = 1.05 / LEVELS;
            for (let r = 0; r < rows - 1; r++) {
                for (let c = 0; c < cols - 1; c++) {
                    const i = r * cols + c;
                    const a = field[i], b = field[i + 1], d = field[i + cols], e = field[i + cols + 1];
                    const min = Math.min(a, b, d, e), max = Math.max(a, b, d, e);
                    const from = Math.max(1, Math.ceil(min / stepV)), to = Math.min(LEVELS, Math.floor(max / stepV));
                    for (let l = from; l <= to; l++) {
                        const z = l * stepV;
                        const x = fr.x + c * cell, y = fr.y + r * cell;
                        const pts: number[] = [];
                        if (a < z !== b < z) pts.push(x + (cell * (z - a)) / (b - a), y);
                        if (b < z !== e < z) pts.push(x + cell, y + (cell * (z - b)) / (e - b));
                        if (d < z !== e < z) pts.push(x + (cell * (z - d)) / (e - d), y + cell);
                        if (a < z !== d < z) pts.push(x, y + (cell * (z - a)) / (d - a));
                        for (let k = 0; k + 3 < pts.length; k += 4) {
                            paths[l - 1].moveTo(pts[k], pts[k + 1]);
                            paths[l - 1].lineTo(pts[k + 2], pts[k + 3]);
                        }
                    }
                }
            }

            ctx.clearRect(0, 0, w, h);
            ctx.save();
            ctx.clip(country);
            ctx.globalAlpha = still ? 1 : Math.min(1, time / 1100);
            ctx.imageSmoothingEnabled = true;
            ctx.drawImage(tint, fr.x, fr.y, cols * cell, rows * cell);
            ctx.globalAlpha = 1;
            paths.forEach((p, i) => {
                const k = i / (LEVELS - 1);
                const main = (i + 1) % 5 === 0; // curva maestra, como en una carta topográfica
                ctx.strokeStyle = `rgba(${mix(low, high, k).join(",")},${main ? 0.6 : 0.34})`;
                ctx.lineWidth = main ? 1.3 : 0.8;
                ctx.stroke(p);
            });
            ctx.restore();
            ctx.strokeStyle = `rgba(${high.join(",")},0.9)`;
            ctx.lineWidth = 1.6;
            ctx.lineJoin = "round";
            ctx.stroke(country);

            // Rutas entre ciudades, con un pulso que viaja
            const current = places[activeRef.current].id;
            const routes = still ? 1 : Math.max(0, Math.min(1, (time - 1500) / 1200));
            ROUTES.forEach(([p, q], i) => {
                const [x0, y0] = at(p), [x1, y1] = at(q);
                const lit = p === current || q === current;
                ctx.strokeStyle = `rgba(${accent.join(",")},${lit ? 0.95 : 0.4})`;
                ctx.lineWidth = lit ? 1.6 : 1;
                ctx.beginPath();
                ctx.moveTo(x0, y0);
                ctx.lineTo(x0 + (x1 - x0) * routes, y0 + (y1 - y0) * routes);
                ctx.stroke();
                if (!still && routes === 1) {
                    const k = (s * 0.22 + i * 0.21) % 1;
                    ctx.fillStyle = `rgba(${accent.join(",")},${Math.sin(k * Math.PI)})`;
                    ctx.beginPath();
                    ctx.arc(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, 2.4, 0, 7);
                    ctx.fill();
                }
            });
        };

        const loop = (now: number) => {
            raf = requestAnimationFrame(loop);
            if (!visible || now - last < 32) return; // ~30 cuadros por segundo bastan
            last = now;
            if (!start) start = now;
            draw(now - start);
        };

        const move = (ev: PointerEvent) => {
            if (ev.pointerType !== "mouse") return;
            const r = el.getBoundingClientRect();
            pointer.x = ev.clientX - r.left;
            pointer.y = ev.clientY - r.top;
            pointer.goal = pointer.x > 0 && pointer.y > 0 && pointer.x < r.width && pointer.y < r.height ? 1 : 0;
        };

        readColors();
        resize();
        const sizes = new ResizeObserver(() => { resize(); if (still) draw(0); });
        sizes.observe(el);
        const themes = new MutationObserver(() => { readColors(); paint(); if (still) draw(0); });
        themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
        seen.observe(el);

        if (still) draw(0);
        else {
            raf = requestAnimationFrame(loop);
            window.addEventListener("pointermove", move, { passive: true });
        }
        return () => {
            cancelAnimationFrame(raf);
            sizes.disconnect();
            themes.disconnect();
            seen.disconnect();
            window.removeEventListener("pointermove", move);
        };
    }, []);

    const place = places[active];
    return (
        <div className="terrain" ref={box}>
            <canvas ref={canvas} aria-hidden="true" />
            {frame && (
                <ul className="terrain-places" aria-label={hero.mapLabel[lang]}>
                    {places.map((p, i) => (
                        <li
                            key={p.id}
                            style={{ left: frame.x + (p.lon - VIEW.lon0) * frame.scale, top: frame.y + (VIEW.lat0 - p.lat) * frame.scale }}
                        >
                            <button
                                type="button"
                                className={`place place-${p.side}`}
                                aria-pressed={i === active}
                                onClick={() => { setActive(i); setHeld(true); }}
                                onFocus={() => { setActive(i); setHeld(true); }}
                                onMouseEnter={() => { setActive(i); setHeld(true); }}
                                onMouseLeave={() => setHeld(false)}
                            >
                                {p.name}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <p className="terrain-note" key={place.id + lang}>
                <strong>{place.name}</strong>
                <span>{place.work[lang]}</span>
            </p>
        </div>
    );
}
