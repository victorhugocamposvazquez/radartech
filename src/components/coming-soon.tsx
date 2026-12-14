import { Card, PageHeader } from "./ui";
import { EmptyState } from "./empty";

export function ComingSoon({ title, description, icon, step, bullets }: { title: string; description: string; icon: React.ReactNode; step: string; bullets: string[] }) {
  return (
    <div className="space-y-8">
      <PageHeader title={title} description={description} />
      <Card>
        <EmptyState icon={icon} title={`Llega en el ${step}`} description="Esta sección se activará cuando esté lista esa parte del sistema. Esto es lo que verás:">
          <ul className="mx-auto grid max-w-xl gap-2 text-left text-sm text-[#414552] sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex gap-2 rounded-lg border border-[#ebeef1] bg-[#f6f8fa] px-3 py-2">
                <span className="text-brand-600" aria-hidden="true">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </EmptyState>
      </Card>
    </div>
  );
}
