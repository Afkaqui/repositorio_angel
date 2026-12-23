import type { Schematic as Kind } from "@/lib/content";

/* Esquemas animados: muestran cómo funciona cada proyecto, no son capturas.
   La animación vive en app/site.css y solo corre en el esquema visible. */

function Trace() {
    const stops = [
        { x: 60, y: 300 }, { x: 150, y: 215 }, { x: 240, y: 250 }, { x: 330, y: 150 }, { x: 420, y: 100 },
    ];
    const path = "M60 300 L150 215 L240 250 L330 150 L420 100";
    return (
        <svg viewBox="0 0 480 400">
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} className="s-faint" d={`M0 ${345 + i * 11} Q120 ${318 + i * 12} 240 ${345 + i * 10} T480 ${335 + i * 11}`} />
            ))}
            <path className="s-line" d={path} />
            <path className="s-accent s-travel" d={path} pathLength={100} />
            {stops.map((p, i) => (
                <g key={i} className="s-stop">
                    <rect className="s-block" x={p.x - 24} y={p.y - 24} width={48} height={48} rx={6} />
                    <path className="s-line" d={`M${p.x - 12} ${p.y - 8} h24 M${p.x - 12} ${p.y} h16 M${p.x - 12} ${p.y + 8} h20`} />
                    <path className="s-check" style={{ animationDelay: `${i * 0.9}s` }} d={`M${p.x + 12} ${p.y + 24} l6 6 l12 -13`} pathLength={1} />
                </g>
            ))}
        </svg>
    );
}

function Vest() {
    return (
        <svg viewBox="0 0 480 400">
            {[70, 120, 170, 220].map((r) => (
                <path key={r} className="s-faint" d={`M${240 - r} 330 A${r} ${r} 0 0 1 ${240 + r} 330`} />
            ))}
            <g className="s-sweep"><path className="s-cone" d="M240 330 L188 118 A218 218 0 0 1 292 118 Z" /></g>
            <path className="s-line s-dash" d="M240 330 V60" />
            <path className="s-accent s-detour" d="M240 330 C240 270 326 268 326 206 S240 140 240 60" pathLength={1} />
            <g className="s-obstacle">
                <rect x={206} y={176} width={68} height={52} rx={4} />
                <path d="M206 228 L274 176 M206 202 L240 176 M240 228 L274 202" />
            </g>
            <circle className="s-line" cx={120} cy={230} r={16} />
            <circle className="s-line" cx={382} cy={150} r={22} />
            <circle className="s-pulse" cx={240} cy={330} r={16} />
            <circle className="s-dot" cx={240} cy={330} r={9} />
            <path className="s-line" d="M222 334 q18 24 36 0" />
        </svg>
    );
}

function Skin() {
    const blob = "M222 128 C262 108 316 132 328 176 C340 214 318 226 312 258 C304 292 252 300 216 282 C178 270 152 244 160 206 C164 170 184 148 222 128 Z";
    return (
        <svg viewBox="0 0 480 400">
            {Array.from({ length: 9 }, (_, i) => (
                <path key={i} className="s-faint" d={`M60 ${70 + i * 33} Q150 ${54 + i * 34} 240 ${72 + i * 32} T420 ${66 + i * 33}`} />
            ))}
            <path className="s-lesion" d={blob} />
            <path className="s-lesion s-lesion-in" d="M228 168 C254 156 284 172 284 200 C286 232 254 252 224 240 C196 230 196 184 228 168 Z" />
            <path className="s-accent s-outline" d={blob} pathLength={1} />
            <g className="s-frame">
                <path d="M130 130 V100 H160 M326 100 H356 V130 M356 286 V316 H326 M160 316 H130 V286" />
            </g>
            <g className="s-scan">
                <rect x={130} y={98} width={226} height={34} />
                <path d="M130 132 H356" />
            </g>
        </svg>
    );
}

function Herd() {
    const cows = [
        { x: 110, y: 110, r: 18 }, { x: 236, y: 92, r: -24 }, { x: 350, y: 150, r: 40 }, { x: 160, y: 240, r: -12 }, { x: 306, y: 280, r: 14 },
    ];
    return (
        <svg viewBox="0 0 480 400">
            <rect className="s-line" x={40} y={40} width={400} height={320} rx={8} />
            <path className="s-faint" d="M40 200 H130 M200 200 H300 M370 200 H440" />
            {cows.map((c, i) => (
                <g key={i} transform={`translate(${c.x} ${c.y})`}>
                    <g className="s-cow" style={{ animationDelay: `${i * -2.3}s` }}>
                        <g transform={`rotate(${c.r})`}>
                            <ellipse className="s-body" rx={27} ry={14} />
                            <circle className="s-body" cx={32} r={8} />
                        </g>
                        <path className="s-accent" d="M-44 -20 V-34 H-30 M30 -34 H44 V-20 M44 20 V34 H30 M-30 34 H-44 V20" />
                        <text x={-44} y={-41}>{`0${i + 1}`}</text>
                    </g>
                </g>
            ))}
        </svg>
    );
}

const all: Record<Kind, () => React.JSX.Element> = { trace: Trace, vest: Vest, skin: Skin, herd: Herd };

export default function Schematic({ kind, on }: { kind: Kind; on: boolean }) {
    const Drawing = all[kind];
    return (
        <div className={`schematic${on ? " is-on" : ""}`} aria-hidden="true">
            <Drawing />
        </div>
    );
}
