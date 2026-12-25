import type { Scene as Kind } from "@/lib/content";

/* Imagen animada de cada proyecto (public/proyectos). KotoshTech y LazarIA usan
   fotos reales; EYWA Agro, Lucy y AquaVision son ilustraciones. Se generan con
   github_perfil/generar_imagenes.py. */
const files: Record<Kind, string> = { trace: "eywa", vest: "lazaria", skin: "lucy", herd: "kotosh", fish: "aquavision" };

export default function Scene({ kind, on, alt }: { kind: Kind; on: boolean; alt: string }) {
    return (
        // SVG animado: next/image no lo optimiza
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`scene${on ? " is-on" : ""}`} src={`/proyectos/${files[kind]}.svg`} alt={alt} width={800} height={640} loading="lazy" decoding="async" />
    );
}
