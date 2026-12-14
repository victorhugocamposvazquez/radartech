import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Avatar } from "@/components/user-menu";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { formatDate, getPanelSession, initials, PLAN_LABEL, ROLE_LABEL } from "@/lib/panel/session";
import { logoutEverywhere } from "./actions";
import { PasswordForm } from "./password-form";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
      <dt className="text-sm text-[#687385]">{label}</dt>
      <dd className="text-sm text-[#1a1f36] sm:col-span-2">{children}</dd>
    </div>
  );
}

function Panel({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div>
        <h2 className="text-base font-bold text-[#1a1f36]">{title}</h2>
        <p className="mt-1 text-sm text-[#687385]">{description}</p>
      </div>
      <Card className="lg:col-span-2">{children}</Card>
    </section>
  );
}

async function AccountContent() {
  const s = await getPanelSession();
  if (!s) redirect("/login");
  return (
    <div className="space-y-10">
      <Card className="overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-[#4f46e5] via-[#ec4899] to-[#f59e0b]" aria-hidden="true" />
        <div className="flex flex-wrap items-end gap-4 px-6 pb-6">
          <div className="-mt-7"><Avatar initials={initials(s.user.email)} size="lg" /></div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-semibold text-[#1a1f36]">{s.user.email}</p>
            <p className="text-sm text-[#687385]">Miembro desde {formatDate(s.user.createdAt)}</p>
          </div>
          {s.workspace && <Badge tone="brand">{ROLE_LABEL[s.workspace.role] ?? s.workspace.role}</Badge>}
        </div>
      </Card>

      <Panel title="Perfil" description="Datos de tu cuenta de acceso.">
        <dl className="divide-y divide-[#ebeef1]">
          <Row label="Correo">{s.user.email}</Row>
          <Row label="Último acceso">{formatDate(s.user.lastSignInAt, true)}</Row>
          <Row label="Identificador"><code className="font-mono text-xs text-[#687385]">{s.user.id}</code></Row>
        </dl>
      </Panel>

      <Panel title="Espacio de trabajo" description="El negocio al que tienes acceso y tu papel en él.">
        {s.workspace ? (
          <dl className="divide-y divide-[#ebeef1]">
            <Row label="Nombre">{s.workspace.name}</Row>
            <Row label="Plan"><Badge tone="slate">{PLAN_LABEL[s.workspace.plan] ?? s.workspace.plan}</Badge></Row>
            <Row label="Tu papel">{ROLE_LABEL[s.workspace.role] ?? s.workspace.role}</Row>
          </dl>
        ) : (
          <p className="px-6 py-5 text-sm text-[#687385]">Todavía no perteneces a ningún espacio de trabajo.</p>
        )}
      </Panel>

      <Panel title="Seguridad" description="Cambia tu contraseña o cierra la sesión en todos tus dispositivos.">
        <div className="space-y-6 p-6">
          <PasswordForm />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ebeef1] pt-6">
            <div>
              <p className="text-sm font-medium text-[#1a1f36]">Cerrar sesión en todas partes</p>
              <p className="text-sm text-[#687385]">Útil si has entrado desde un equipo que no es tuyo.</p>
            </div>
            <form action={logoutEverywhere}>
              <Button variant="danger">Cerrar todas las sesiones</Button>
            </form>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export default function CuentaPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Mi cuenta" description="Tu perfil, tu espacio de trabajo y la seguridad de tu acceso." />
      <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-[#f6f8fa]" />}>
        <AccountContent />
      </Suspense>
    </div>
  );
}
