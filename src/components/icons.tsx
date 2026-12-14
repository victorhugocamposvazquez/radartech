const base = { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
type P = { className?: string };
const c = (className?: string) => className ?? "h-4 w-4 shrink-0";

export const IconHome = ({ className }: P) => <svg {...base} className={c(className)}><path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1V9.5Z" /></svg>;
export const IconRadar = ({ className }: P) => <svg {...base} className={c(className)}><circle cx="10" cy="10" r="7" /><circle cx="10" cy="10" r="3" /><path d="m10 10 5-5" /></svg>;
export const IconVideo = ({ className }: P) => <svg {...base} className={c(className)}><rect x="2.5" y="5" width="11" height="10" rx="2" /><path d="m13.5 9 4-2.5v7l-4-2.5" /></svg>;
export const IconStore = ({ className }: P) => <svg {...base} className={c(className)}><path d="M3 8h14l-1-4H4L3 8Zm0 0v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M8 17v-4h4v4" /></svg>;
export const IconMoney = ({ className }: P) => <svg {...base} className={c(className)}><path d="M3 15 8 10l3 3 6-6" /><path d="M13 7h4v4" /></svg>;
export const IconServer = ({ className }: P) => <svg {...base} className={c(className)}><rect x="3" y="3" width="14" height="5" rx="1.5" /><rect x="3" y="12" width="14" height="5" rx="1.5" /><path d="M6 5.5h.01M6 14.5h.01" strokeWidth={2.2} /></svg>;
export const IconList = ({ className }: P) => <svg {...base} className={c(className)}><path d="M5 4h10M5 8h10M5 12h6M5 16h4" /></svg>;
export const IconUser = ({ className }: P) => <svg {...base} className={c(className)}><circle cx="10" cy="7" r="3.5" /><path d="M3.5 17a6.5 6.5 0 0 1 13 0" /></svg>;
export const IconLogout = ({ className }: P) => <svg {...base} className={c(className)}><path d="M8 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M13 13l3-3-3-3M16 10H8" /></svg>;
export const IconBell = ({ className }: P) => <svg {...base} className={c(className)}><path d="M5 8a5 5 0 0 1 10 0c0 5 2 6 2 6H3s2-1 2-6M8.5 17a1.5 1.5 0 0 0 3 0" /></svg>;
export const IconChevron = ({ className }: P) => <svg {...base} className={c(className)}><path d="m7 8 3 3 3-3" /></svg>;
export const IconSearch = ({ className }: P) => <svg {...base} className={c(className)}><circle cx="9" cy="9" r="5.5" /><path d="m13 13 4 4" /></svg>;
export const IconBook = ({ className }: P) => <svg {...base} className={c(className)}><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H16v12H5.5A1.5 1.5 0 0 0 4 16.5v-12ZM4 16.5A1.5 1.5 0 0 0 5.5 18H16" /></svg>;
export const IconAlert = ({ className }: P) => <svg {...base} className={c(className)}><path d="M10 3 2.5 16h15L10 3ZM10 8v3.5M10 14h.01" /></svg>;
export const IconBolt = ({ className }: P) => <svg {...base} className={c(className)}><path d="M11 2 4 11h5l-1 7 7-9h-5l1-7Z" /></svg>;
