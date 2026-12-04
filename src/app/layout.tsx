import Image from "next/image";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/navigation";
import { brand, navigation } from "@/lib/config";
import "./globals.css";
import "./projetos/laboratorio.css";
export const metadata: Metadata = {
  title: {
    default: `${brand.name} — ${brand.slogan}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  ...(brand.domain ? { metadataBase: new URL(brand.domain) } : {}),
  openGraph: {
    title: brand.name,
    description: brand.description,
    locale: "pt_BR",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip" href="#main">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div>
            <Link className="logo" href="/">
              <Image src="/images/leomaker.svg" alt={brand.name} width={150} height={29} />
            </Link>
            <p>{brand.description}</p>
            <small>{brand.city}</small>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.slice(1).map(([n, h]) => (
              <Link key={h} href={h}>
                {n}
              </Link>
            ))}
          </div>
          <div>
            <h3>Vamos conversar</h3>
            <Link href="/contato">Contato e orçamento</Link>
            {brand.instagram && <a href={brand.instagram}>Instagram</a>}
            <Link href="/privacidade">Política de privacidade</Link>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.
            <span>{brand.signature}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
