import type { Metadata } from "next";
import { changelog } from "@/content/changelog";

export const metadata: Metadata = { title: "Cambios · RadarTech" };

const KIND_LABEL = { nuevo: "Nuevo", mejora: "Mejora", arreglo: "Arreglo", infra: "Infraestructura" } as const;

export default function CambiosPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">Registro de cambios</h1>
      <ol className="space-y-6">
        {changelog.map((entry) => (
          <li key={entry.date + entry.title} className="rounded-lg border border-neutral-200 p-5 dark:border-neutral-800">
            <p className="text-xs text-neutral-500">
              <time dateTime={entry.date}>{entry.date}</time> · {KIND_LABEL[entry.kind]}
            </p>
            <h2 className="mt-1 font-medium">{entry.title}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-400">
              {entry.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
