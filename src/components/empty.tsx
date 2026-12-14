export function EmptyState({ icon, title, description, children }: { icon: React.ReactNode; title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="px-6 py-14 text-center">
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">{icon}</div>
      <p className="font-medium text-slate-900">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">{description}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function NoAccess() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
      <p className="font-medium text-amber-900">Tu cuenta todavía no tiene acceso a ningún espacio de trabajo.</p>
      <p className="mt-1 text-sm text-amber-800">Cuando te den acceso verás aquí los datos de tu negocio.</p>
    </div>
  );
}
