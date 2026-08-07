import { useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Panel = "summary" | "support" | null;

export function JourneyEnd() {
  const [open, setOpen] = useState<Panel>(null);
  const [sent, setSent] = useState(false);
  const toggle = (panel: Exclude<Panel, null>) => setOpen((current) => current === panel ? null : panel);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };

  return (
    <section id="despues-del-recorrido" className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="light-beam left-1/2 top-0 size-[34rem] -translate-x-1/2 opacity-50" />
      <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-primary">Fin del recorrido</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-semibold tracking-tight sm:text-5xl">Ahora elige por donde continuar</h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-muted-foreground sm:text-base">La experiencia 3D termina aquí. A partir de este punto, la landing vuelve a su desplazamiento normal.</p>

        <div className="mx-auto mt-12 grid max-w-3xl gap-4 md:grid-cols-2">
          <button type="button" onClick={() => toggle("summary")} aria-expanded={open === "summary"} className={cn("glass rounded-3xl p-7 text-left transition hover:border-primary/50", open === "summary" && "border-primary/50 bg-primary/10")}> 
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">01</span><span className="mt-4 block font-display text-2xl font-semibold">Resumen rápido</span><span className="mt-2 block text-sm leading-relaxed text-muted-foreground">Qué hace Sonda, para quién es y qué cambia desde la primera semana.</span><ChevronDown className={cn("mt-6 size-5 text-primary transition-transform", open === "summary" && "rotate-180")} />
          </button>
          <button type="button" onClick={() => toggle("support")} aria-expanded={open === "support"} className={cn("glass rounded-3xl p-7 text-left transition hover:border-primary/50", open === "support" && "border-primary/50 bg-primary/10")}>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">02</span><span className="mt-4 block font-display text-2xl font-semibold">Contacto, ayuda y soporte</span><span className="mt-2 block text-sm leading-relaxed text-muted-foreground">Solicita una demo o cuéntanos qué necesitas automatizar.</span><ChevronDown className={cn("mt-6 size-5 text-primary transition-transform", open === "support" && "rotate-180")} />
          </button>
        </div>

        {open === "summary" && <div className="glass mx-auto mt-5 max-w-3xl rounded-3xl p-7 sm:p-9"><h3 className="font-display text-xl font-semibold">Sonda en un vistazo</h3><div className="mt-6 grid gap-5 text-sm leading-relaxed text-muted-foreground sm:grid-cols-3"><p><strong className="block text-foreground">Lee</strong>Extrae datos de facturas, contratos, fotos, PDF y EDI sin plantillas.</p><p><strong className="block text-foreground">Controla</strong>Detecta duplicados, anomalías, cambios e incoherencias antes del pago.</p><p><strong className="block text-foreground">Automatiza</strong>Clasifica, activa aprobaciones y se integra con tu ERP o API.</p></div></div>}
        {open === "support" && <div id="contacto" className="glass mx-auto mt-5 max-w-3xl rounded-3xl p-7 sm:p-9"><h3 className="font-display text-xl font-semibold">Cuéntanos tu caso</h3><p className="mt-2 text-sm text-muted-foreground">Te respondemos en menos de 24 horas laborables.</p>{sent ? <p role="status" className="mt-6 rounded-2xl border border-primary/35 bg-primary/10 p-5 text-sm">Solicitud recibida. Prepararemos una demo centrada en tu caso.</p> : <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2"><div><Label htmlFor="nombre">Nombre y apellidos</Label><Input id="nombre" required autoComplete="name" className="mt-1.5" /></div><div><Label htmlFor="email">Correo corporativo</Label><Input id="email" required type="email" autoComplete="email" className="mt-1.5" /></div><div className="sm:col-span-2"><Label htmlFor="mensaje">¿Qué documentos quieres automatizar?</Label><Textarea id="mensaje" rows={3} className="mt-1.5" /></div><Button type="submit" variant="hero" className="sm:w-fit">Solicitar demo <ArrowRight aria-hidden="true" /></Button></form>}</div>}
      </div>
    </section>
  );
}
