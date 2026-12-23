import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Angel Kaqui – Software, datos e IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
    // Curvas de nivel concéntricas: el mismo motivo de la portada
    const rings = Array.from({ length: 11 }, (_, i) => 90 + i * 74);
    return new ImageResponse(
        (
            <div
                style={{
                    width: "1200px", height: "630px", background: "#10161c", color: "#e9edf0",
                    display: "flex", flexDirection: "column", justifyContent: "flex-end",
                    padding: "72px", position: "relative", overflow: "hidden",
                }}
            >
                {rings.map((r, i) => (
                    <div
                        key={r}
                        style={{
                            position: "absolute", display: "flex",
                            left: `${930 - r / 2}px`, top: `${190 - r * 0.36}px`,
                            width: `${r}px`, height: `${r * 0.72}px`,
                            borderRadius: "50%", transform: "rotate(-24deg)",
                            border: `${i % 5 === 0 ? 2 : 1}px solid ${i < 3 ? "#d9a172" : "#3f5468"}`,
                        }}
                    />
                ))}
                <div style={{ display: "flex", fontSize: "104px", fontWeight: 700, letterSpacing: "-3px" }}>Angel Kaqui</div>
                <div style={{ display: "flex", fontSize: "34px", color: "#a6b3be", marginTop: "12px", maxWidth: "820px", lineHeight: 1.35 }}>
                    Software, datos e inteligencia artificial para el agro, la salud y la inclusión
                </div>
            </div>
        ),
        { ...size }
    );
}
