import "@fontsource-variable/manrope";
import "./style.css";
import { Header } from "../components/client";
import { site, name, github, linkedin } from "./data";
import { Analytics } from "@vercel/analytics/next";
export const metadata = {
  metadataBase: new URL(site + "/"),
  title: { default: name + " | Data & AI Engineer", template: "%s | " + name },
  description:
    "Data engineering, applied AI and research by Sai Srinivas Chintapenta.",
  openGraph: { images: [site + "/sai.webp"] },
  twitter: { card: "summary" as const, images: [site + "/sai.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfilePage",
              mainEntity: {
                "@type": "Person",
                name,
                url: site,
                sameAs: [github, linkedin],
              },
            }),
          }}
        />
        <Header />
        <main id="main">{children}</main>
        <footer className="wrap flex justify-between py-10">
          <span>
            &copy; {new Date().getFullYear()} {name}
          </span>
          <a href="#main">Back to top &uarr;</a>
        </footer>
        {process.env.NEXT_PUBLIC_ANALYTICS === "1" && <Analytics />}
      </body>
    </html>
  );
}
