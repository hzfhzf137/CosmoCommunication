/* eslint-disable react/prop-types */
export function InventoryPanel({ eyebrow, title, children, tone = "orange" }) {
  const accents = { orange: "text-orange-300", blue: "text-blue-300", emerald: "text-emerald-300", purple: "text-violet-300" };
  return <section className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5 shadow-xl md:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${accents[tone]}`}>{eyebrow}</p><h2 className="mt-1 text-xl font-bold text-slate-100">{title}</h2></div></div>{children}</section>;
}

export function MovementList({ items }) { return <div className="divide-y divide-slate-700/70">{items.map(([date, description]) => <div className="grid gap-2 py-3 sm:grid-cols-[110px_1fr]" key={`${date}-${description}`}><span className="text-xs font-semibold text-slate-500">{date}</span><span className="text-sm text-slate-200">{description}</span></div>)}</div>; }

export function StockTable({ items }) { return <div className="overflow-hidden rounded-xl border border-slate-700/70"><div className="grid grid-cols-[1fr_auto] gap-3 bg-slate-800/70 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500"><span>Item</span><span>Rate</span></div>{items.map((item) => <div className="grid grid-cols-[1fr_auto] gap-3 border-t border-slate-700/70 px-4 py-4" key={item.name}><div><strong className="block text-sm text-slate-100">{item.name}</strong><span className="text-xs text-orange-300">{item.quantity}</span><p className="mt-1 text-xs text-slate-500">{item.breakdown}</p></div><span className="text-xs font-semibold text-slate-300">{item.rate}</span></div>)}</div>; }
