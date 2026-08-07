import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { ScrollRoom } from "@/components/site/ScrollRoom";
import { SiteFooter } from "@/components/site/SiteFooter";
import { JourneyEnd } from "@/components/site/JourneyEnd";

const title = "Sonda — Automatiza la lectura y control de tus facturas";
const description =
  "Sonda lee, clasifica y revisa facturas y documentos con IA: extrae datos, detecta errores y cambios, automatiza flujos e integra tu ERP.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Sonda",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="inicio" className="relative min-h-screen overflow-x-clip">
      <a
        href="#producto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <ScrollRoom />
        <JourneyEnd />
      </main>
      <div className="relative z-10 bg-background">
        <SiteFooter />
      </div>
    </div>
  );
}
