import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-documents.jpg";
import { Reveal } from "./Reveal";

const highlights = [
  "Lectura automática de facturas",
  "Detección de errores y desvíos",
  "Integración con tu ERP",
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="grid-backdrop absolute inset-0" aria-hidden="true" />
      <div
        className="light-beam animate-pulse-glow top-[-14rem] left-1/2 h-[36rem] w-[46rem] -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-primary-glow backdrop-blur">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Copiloto documental con IA para empresas
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-4xl leading-[1.05] font-semibold text-balance sm:text-6xl md:text-7xl">
              Tus documentos, <span className="text-gradient">leídos y entendidos</span> solos
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Sonda clasifica facturas y contratos, extrae los datos clave, detecta errores y
              cambios, y automatiza el flujo completo hasta tu ERP. Sin plantillas y en lenguaje
              natural.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="hero" size="lg" asChild>
                <a href="#contacto">
                  Solicitar demo
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <a href="#producto">Ver cómo funciona</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={380} className="relative mt-16 sm:mt-20">
          <div
            className="light-beam bottom-[-6rem] left-1/2 h-72 w-[80%] -translate-x-1/2 opacity-70"
            aria-hidden="true"
          />
          <div className="glass relative overflow-hidden rounded-[2rem] p-2 shadow-float sm:p-3">
            <img
              src={heroImage}
              width={1440}
              height={1088}
              fetchPriority="high"
              alt="Facturas y documentos digitalizados procesados por el motor de lectura de Sonda"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-white/10 ring-inset"
              aria-hidden="true"
            />
          </div>

          <div className="glass animate-float-slow absolute -bottom-6 left-4 hidden rounded-2xl px-5 py-4 shadow-float sm:block">
            <p className="text-[0.7rem] tracking-widest text-muted-foreground uppercase">
              Anomalía detectada
            </p>
            <p className="mt-1 text-sm font-medium">IVA duplicado · Factura #2041</p>
          </div>
          <div className="glass animate-float-slow absolute -top-6 right-4 hidden rounded-2xl px-5 py-4 shadow-float sm:block">
            <p className="text-[0.7rem] tracking-widest text-muted-foreground uppercase">
              Procesado en
            </p>
            <p className="mt-1 text-sm font-medium">3,4 segundos</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
