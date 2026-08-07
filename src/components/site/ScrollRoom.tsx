import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/Logo";
import { getStationRanges, ROOM_HEIGHT_VH, STATIONS, type StationRange } from "@/components/site/room-content";

const RoomScene = lazy(() => import("@/components/three/RoomScene"));

const RANGES = getStationRanges(STATIONS.filter((station) => station.id !== "contacto"));

function cardWidthClass(station: StationRange) {
  switch (station.kind) {
    case "metric":
    case "logos":
    case "grid":
      return "w-full max-w-3xl";
    case "testimonials":
      return "w-full max-w-4xl";
    case "pricing":
      return "w-full max-w-5xl";
    case "contact":
      return "w-full max-w-3xl";
    default:
      return "w-full max-w-lg";
  }
}

function StationHeader({ station }: { station: StationRange }) {
  return (
    <>
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">{station.kicker}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-4xl">{station.title}</h2>
      {station.body ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{station.body}</p>
      ) : null}
    </>
  );
}

function StationBody({ station }: { station: StationRange }) {
  const [sent, setSent] = useState(false);

  switch (station.kind) {
    case "story":
      return station.bullets ? (
        <ul className="mt-6 space-y-2.5">
          {station.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-sm text-foreground/90">
              <span className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
              {b}
            </li>
          ))}
        </ul>
      ) : null;

    case "grid":
      return (
        <>
          {station.capabilities ? (
            <dl className="mt-7 grid gap-4 text-left sm:grid-cols-2">
              {station.capabilities.map((c, i) => (
                <div key={c.title} className="rounded-2xl border border-primary/15 bg-background/30 p-4">
                  <dt className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-[0.7rem] font-semibold text-primary-glow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c.title}
                  </dt>
                  <dd className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {c.description}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {station.note ? (
            <p className="mt-6 rounded-2xl border border-primary/25 bg-primary/10 p-4 text-sm leading-relaxed text-foreground/90">
              {station.note}
            </p>
          ) : null}
        </>
      );

    case "metric":
      return station.metric ? (
        <dl className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {station.metric.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-gradient text-3xl font-semibold sm:text-4xl">{m.value}</dd>
              <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </dl>
      ) : null;

    case "logos":
      return station.logos ? (
        <ul className="mt-7 flex flex-wrap justify-center gap-3">
          {station.logos.map((name) => (
            <li
              key={name}
              className="rounded-full border border-primary/20 bg-background/30 px-4 py-2 font-display text-sm font-semibold text-muted-foreground/80 transition-colors hover:text-foreground"
            >
              {name}
            </li>
          ))}
        </ul>
      ) : null;

    case "testimonials":
      return station.testimonials ? (
        <div className="mt-7 grid gap-4 text-left md:grid-cols-3">
          {station.testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-primary/15 bg-background/30 p-5"
            >
              <Quote className="size-5 text-primary/70" aria-hidden="true" />
              <blockquote className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-pretty text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 flex min-w-0 items-center gap-2.5 border-t border-border pt-4">
                <span
                  className="bg-brand-gradient grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-primary-foreground"
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium">{t.name}</span>
                  <span className="block truncate text-[0.7rem] text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null;

    case "pricing":
      return station.plans ? (
        <div className="mt-7 grid items-stretch gap-4 text-left">
          {station.plans.slice(0, 1).map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "relative flex h-full flex-col rounded-2xl border border-primary/15 bg-background/30 p-5",
                plan.highlight && "border-primary/50 shadow-glow lg:-translate-y-2",
              )}
            >
              {plan.highlight ? (
                <span className="bg-brand-gradient absolute -top-3 left-5 rounded-full px-3 py-1 text-[0.65rem] font-semibold text-primary-foreground">
                  Más elegido
                </span>
              ) : null}
              <h3 className="text-base font-semibold">{plan.name}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground">{plan.description}</p>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-2xl font-semibold">{plan.price}</span>
                <span className="text-xs text-muted-foreground">{plan.period}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-primary-glow" aria-hidden="true" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant={plan.highlight ? "hero" : "glass"} size="sm" className="mt-6 w-full" asChild>
                <a href="#despues-del-recorrido">{plan.cta}</a>
              </Button>
            </article>
          ))}
        </div>
      ) : null;

    case "contact": {
      const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSent(true);
      };
      return (
        <div className="mt-7 grid gap-8 text-left lg:grid-cols-2 lg:gap-10">
          <div>
            {station.bullets ? (
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {station.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {sent ? (
            <div
              role="status"
              className="flex flex-col justify-center rounded-2xl border border-primary/40 bg-primary/10 p-6 text-center"
            >
              <p className="font-display text-lg font-semibold">Solicitud recibida</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Te escribimos en menos de 24 horas laborables para agendar la demo.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4" noValidate={false}>
              <div className="grid gap-1.5">
                <Label htmlFor="nombre">Nombre y apellidos</Label>
                <Input id="nombre" name="nombre" autoComplete="name" required />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="email">Correo corporativo</Label>
                <Input id="email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="empresa">Empresa</Label>
                <Input id="empresa" name="empresa" autoComplete="organization" required />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="mensaje">¿Qué documentos quieres automatizar?</Label>
                <Textarea id="mensaje" name="mensaje" rows={2} />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">
                Solicitar demo
                <ArrowRight aria-hidden="true" />
              </Button>
              <p className="text-xs text-muted-foreground">
                Al enviar aceptas que contactemos contigo sobre Sonda. Nunca compartimos tus datos.
              </p>
            </form>
          )}
        </div>
      );
    }

    default:
      return null;
  }
}

export function ScrollRoom() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const introRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const raceLock = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    let raf = 0;
    const update = () => {
      const el = wrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        progress.current = p;

        // intro fades out as the journey starts
        if (introRef.current) {
          const o = Math.max(0, 1 - p / 0.1);
          introRef.current.style.opacity = String(o);
          introRef.current.style.transform = `translate3d(0, ${(1 - o) * -40}px, 0) scale(${0.96 + o * 0.04})`;
          introRef.current.style.pointerEvents = o < 0.2 ? "none" : "auto";
        }

        RANGES.forEach((station, i) => {
          const card = cardRefs.current[i];
          if (!card) return;
          const local = (p - station.start) / station.span;
          let o = 0;
          if (local > -0.35 && local < 1.2) {
            o = local < 0.25 ? (local + 0.35) / 0.6 : local > 0.75 ? (1.2 - local) / 0.45 : 1;
          }
          o = Math.min(1, Math.max(0, o));
          card.style.opacity = String(o);
          card.style.transform = `translate3d(0, ${(1 - o) * 60}px, ${(o - 1) * 120}px)`;
          card.style.pointerEvents = o > 0.6 ? "auto" : "none";
          card.style.visibility = o <= 0.01 ? "hidden" : "visible";
        });

        if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
      }
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const stops = RANGES.filter((station) => station.id.startsWith("plan-"));
    const onWheel = (event: WheelEvent) => {
      const el = wrapRef.current;
      if (!el || raceLock.current || stops.length !== 3) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      if (p < stops[0].start - 0.025 || p > stops[2].end + 0.02 || Math.abs(event.deltaY) < 4) return;
      event.preventDefault();
      const current = stops.reduce((best, stop, index) => Math.abs(p - stop.mid) < Math.abs(p - stops[best].mid) ? index : best, 0);
      const next = Math.max(0, Math.min(2, current + (event.deltaY > 0 ? 1 : -1)));
      if (next === current) return;
      raceLock.current = true;
      window.scrollTo({ top: el.offsetTop + stops[next].mid * total, behavior: "smooth" });
      window.setTimeout(() => { raceLock.current = false; }, 650);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div ref={wrapRef} id="producto" className="relative" style={{ height: `${ROOM_HEIGHT_VH}vh` }}>
      {/* In-flow anchor markers so #flujos, #copiloto, #planes, #contacto scroll to the right depth */}
      {RANGES.filter((s): s is StationRange & { anchor: string } => Boolean(s.anchor)).map((s) => (
        <div
          key={s.anchor}
          id={s.anchor}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-px scroll-mt-24"
          style={{ top: `${s.start * 100}%` }}
        />
      ))}

      <div className="sticky top-0 h-screen overflow-hidden">
        {/* 3D room */}
        <div className="absolute inset-0">
          {ready && (
            <Suspense fallback={null}>
              <RoomScene progress={progress} />
            </Suspense>
          )}
        </div>

        {/* atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,hsl(230_60%_3%/0.85)_100%)]" />

        {/* progress rail */}
        <div className="pointer-events-none absolute right-6 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-foreground/15 md:block">
          <div ref={barRef} className="h-full w-px origin-top bg-primary shadow-[0_0_12px_var(--color-primary)]" />
        </div>

        {/* Intro / hero */}
        <div
          ref={introRef}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <div className="glass mb-6 flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-wide text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
            IA documental para equipos financieros
          </div>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Entra en la sala donde tus <span className="text-gradient">facturas se procesan solas</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
            Sonda lee, clasifica, verifica y contabiliza cada documento. Baja y recorre la sala hasta el final.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="hero" size="lg" asChild>
              <a href="#contacto">Solicitar demo</a>
            </Button>
            <Button variant="glass" size="lg" asChild>
              <a href="#planes">Ver planes</a>
            </Button>
          </div>
          <div className="mt-14 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Scroll
            <span className="relative h-10 w-px bg-foreground/20">
              <span className="absolute inset-x-0 top-0 h-3 animate-[scrollhint_1.8s_ease-in-out_infinite] bg-primary" />
            </span>
          </div>
        </div>

        {/* Floating info cards */}
        {RANGES.map((station, i) => (
          <div
            key={station.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            style={{ opacity: 0, visibility: "hidden" }}
            className={cn(
              "absolute inset-x-0 top-1/2 flex -translate-y-1/2 px-6 will-change-transform md:px-14",
              station.align === "left" ? "justify-start" : station.align === "right" ? "justify-end" : "justify-center",
            )}
          >
            <article
              className={cn(
                "glass relative rounded-3xl border border-primary/20 p-7 shadow-[0_30px_80px_-30px_hsl(210_100%_50%/0.55)] sm:p-9",
                cardWidthClass(station),
                station.align === "center" && "text-center",
              )}
            >
              <div className="absolute -inset-px -z-10 rounded-3xl bg-gradient-to-b from-primary/25 to-transparent opacity-60 blur-md" />
              <StationHeader station={station} />
              <StationBody station={station} />
            </article>
          </div>
        ))}

        {/* corner brand */}
        <div className="pointer-events-none absolute bottom-6 left-6 hidden items-center gap-2 opacity-60 md:flex">
          <Logo className="size-6" />
          <span className="text-xs tracking-widest text-muted-foreground">SALA SONDA</span>
        </div>
      </div>
    </div>
  );
}
