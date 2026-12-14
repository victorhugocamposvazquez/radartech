export function EmptyState({ icon, title, description, children }: { icon: React.ReactNode; title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="px-6 py-14 text-center">
      <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-[#f6f8fa] text-[#687385]" aria-hidden="true">{icon}</div>
      <p className="font-medium text-[#1a1f36]">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#687385]">{description}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function NoAccess() {
  return (
    <div className="rounded-lg bg-[#fcedb9]/60 p-5">
      <p className="font-medium text-[#a82c00]">Tu cuenta todavía no tiene acceso a ningún espacio de trabajo.</p>
      <p className="mt-1 text-sm text-[#a82c00]/80">Cuando te den acceso verás aquí los datos de tu negocio.</p>
    </div>
  );
}
