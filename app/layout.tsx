import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Lucas Lago Fit — Organize. Aprenda. Evolua.";
  const description = "Plataforma educacional para organizar seus treinos, aprender sobre exercícios, acompanhar sua evolução e crescer em comunidade.";
  return {
    title,
    description,
    icons: { icon: "/assets/logo.png", shortcut: "/assets/logo.png" },
    openGraph: { title, description, type: "website", images: [{ url: `${origin}/og.png`, width: 1680, height: 945, alt: "Lucas Lago Fit — Organize. Aprenda. Evolua." }] },
    twitter: { card: "summary_large_image", title, description, images: [`${origin}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><head>{["home","workout","community","progress","login","complete"].map((name)=><link key={name} rel="preload" as="image" href={`/assets/screen-${name}.jpeg`} />)}</head><body className={GeistSans.variable}>{children}</body></html>;
}
