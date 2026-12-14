export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-lg border border-[#e3e8ee] bg-white ${className}`}>{children}</div>;
}

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#ebeef1] pb-5">
      <div>
        <h1 className="text-[28px] font-bold leading-tight tracking-tight text-[#1a1f36]">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#697386]">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="text-lg font-bold tracking-tight text-[#1a1f36]">{children}</h2>;
}

const TONES = {
  green: "bg-[#d7f7c2] text-[#05690d]",
  amber: "bg-[#fcedb9] text-[#a82c00]",
  slate: "bg-[#ebeef1] text-[#545969]",
  brand: "bg-brand-50 text-brand-700",
  red: "bg-[#ffe7f2] text-[#b3093c]",
} as const;

export function Badge({ tone, children }: { tone: keyof typeof TONES; children: React.ReactNode }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-medium ${TONES[tone]}`}>{children}</span>;
}

export function Button({ children, variant = "secondary", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" }) {
  const styles = {
    primary: "bg-brand-500 text-white shadow-[0_1px_1px_rgb(0_0_0/0.12),0_2px_5px_rgb(60_66_87/0.12),inset_0_-1px_0_rgb(0_0_0/0.12)] hover:bg-brand-600",
    secondary: "bg-white text-[#30313d] shadow-[0_0_0_1px_rgb(64_68_82/0.16),0_2px_5px_rgb(64_68_82/0.08)] hover:text-[#1a1f36]",
    danger: "bg-white text-[#df1b41] shadow-[0_0_0_1px_rgb(223_27_65/0.3),0_2px_5px_rgb(64_68_82/0.08)] hover:bg-[#fff5f7]",
  }[variant];
  return (
    <button {...props} className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/25 disabled:opacity-60 ${styles} ${className}`}>
      {children}
    </button>
  );
}
