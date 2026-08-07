import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const stats = [
  { value: 98.6, suffix: " %", decimals: 1, label: "Precisión en extracción de datos" },
  { value: 12, suffix: " h", label: "Ahorradas por persona y semana" },
  { value: 3.4, suffix: " s", decimals: 1, label: "Tiempo medio por documento" },
  { value: 40, prefix: "+", suffix: " M", label: "Documentos procesados" },
];

export function Stats() {
  return (
    <Section ariaLabel="Resultados de Sonda" className="py-16 sm:py-20">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12">
          <div
            className="light-beam top-[-8rem] left-1/2 h-64 w-[70%] -translate-x-1/2 opacity-60"
            aria-hidden="true"
          />
          <dl className="relative grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="text-gradient font-display block text-4xl font-semibold sm:text-5xl">
                    <Counter
                      to={stat.value}
                      prefix={stat.prefix ?? ""}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                    />

                  </span>
                  <span className="mt-3 block text-sm text-muted-foreground">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
