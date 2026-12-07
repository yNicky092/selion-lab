import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selion Lab",
  description:
    "Explore Silicon Emergence: a 72-level campaign across 6 chapters plus Infinite Sandbox on Desktop and Android, featuring 3D FinFET place-and-route and Glass-Box ICs.",
  alternates: {
    canonical: "/work/",
  },
  openGraph: {
    title: "Selion Lab",
    description:
      "Silicon Emergence by Selion Lab: 72-level campaign, 6 chapters + Infinite Sandbox, 3D FinFET place-and-route, and Glass-Box ICs on Desktop & Android.",
    url: "https://selionlab.com/work/",
    images: [
      {
        url: "/images/silicon-emergence-vlsi.jpg",
        width: 1280,
        height: 714,
        alt: "Silicon Emergence 3D FinFET transistors and Glass-Box IC",
      },
    ],
  },
};

export default function WorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
