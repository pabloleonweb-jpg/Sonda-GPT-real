import { Logo } from "./Logo";

const groups = [
  {
    title: "Producto",
    links: [
      { label: "Funcionalidades", href: "#producto" },
      { label: "Cómo funciona", href: "#flujos" },
      { label: "Copiloto", href: "#copiloto" },
      { label: "Planes", href: "#planes" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre Sonda", href: "#inicio" },
      { label: "Clientes", href: "#producto" },
      { label: "Contacto", href: "#contacto" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border py-14">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <a href="#inicio" className="flex items-center gap-2.5">
            <Logo className="flex" />
            <span className="font-display text-lg font-semibold">Sonda</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Software propio de lectura, control y automatización documental para empresas.
          </p>
        </div>

        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto mt-12 w-full max-w-6xl px-5 sm:px-8">
        <p className="border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Sonda. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
