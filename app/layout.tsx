import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://afkaqui.vercel.app"),
  title: "Angel Kaqui – Software, datos e IA",
  description:
    "Portafolio de Angel Francisco Kaqui Aquino, Bachiller en Ingeniería de Sistemas (Quinto Superior, UNHEVAL). Software, datos e inteligencia artificial para el agro, la salud y la inclusión.",
  keywords: [
    "Angel Kaqui", "afkaqui", "Bachiller en Ingeniería de Sistemas", "análisis de datos", "inteligencia artificial",
    "Next.js", "Python", "Power BI", "ciberseguridad", "IoT", "gestión de proyectos", "Perú"
  ],
  authors: [{ name: "Angel Francisco Kaqui Aquino", url: "https://github.com/afkaqui" }],
  openGraph: {
    title: "Angel Kaqui – Software, datos e IA",
    description:
      "Bachiller en Ingeniería de Sistemas. Software, datos e IA para el agro, la salud y la inclusión: EYWA Agro, LazarIA, Lucy y KotoshTech.",
    type: "website",
    url: "https://afkaqui.vercel.app",
    siteName: "afkaqui",
    images: [
      {
        url: "https://afkaqui.vercel.app/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Angel Kaqui – Software, datos e IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Angel Kaqui – Software, datos e IA",
    description:
      "Bachiller en Ingeniería de Sistemas. Software, datos e IA para el agro, la salud y la inclusión: EYWA Agro, LazarIA, Lucy y KotoshTech.",
    images: ["https://afkaqui.vercel.app/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
