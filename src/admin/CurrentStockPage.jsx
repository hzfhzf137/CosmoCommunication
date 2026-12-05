/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import StockLevelCard from "./StockLevelCard.jsx";
import { currentStock } from "./inventoryData.js";
import { getInventory, updateStockLevel } from "./api.js";

const groups = [["ink", "Ink stock"], ["consumables", "Cleaner & oil"], ["finishing", "Finishing stock"]];

function StockGroup({ id, title, items, onUpdate }) {
  return <section id={id} className="scroll-mt-24 rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5 shadow-xl md:p-6"><div className="mb-5"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Stock levels</p><h2 className="mt-1 text-xl font-bold text-slate-100">{title}</h2></div><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{items.map((item) => <StockLevelCard item={item} key={item.name} onSave={onUpdate} />)}</div></section>;
}

export default function CurrentStockPage() {
  const [stock, setStock] = useState(currentStock);
  const [loadError, setLoadError] = useState("");
  useEffect(() => { getInventory().then((result) => setStock(result.data.stock)).catch((error) => setLoadError(error.message)); }, []);
  const updateStock = async (item) => {
    try {
      const result = await updateStockLevel(item.id || item._id, item);
      setStock(result.data.stock);
      setLoadError("");
    } catch (error) { setLoadError(error.message); }
  };
  return <section className="min-h-[calc(100vh-80px)] bg-[#0b111d] px-5 py-8 text-[#f2f5fa] lg:px-8"><div className="mx-auto w-full max-w-7xl"><div className="mb-6 flex flex-wrap items-end justify-between gap-5"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Stock control</p><h1 className="mt-2 text-3xl font-bold text-slate-100">Current stock</h1><p className="mt-2 max-w-2xl text-sm text-slate-400">See what is in store and what is currently assigned to the 2 Color and 4 Color machines.</p></div><div className="flex gap-2 text-xs"><span className="rounded-full bg-orange-400/10 px-3 py-2 text-orange-200">2 Color machine</span><span className="rounded-full bg-blue-400/10 px-3 py-2 text-blue-200">4 Color machine</span></div></div>{loadError && <p className="mb-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{loadError}. Showing sample stock until the backend inventory is available.</p>}<nav className="sticky top-0 z-10 mb-6 flex gap-2 overflow-x-auto rounded-xl border border-slate-700/70 bg-[#111b2b]/95 p-2 backdrop-blur" aria-label="Current stock sections">{groups.map(([id, title]) => <a className="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-orange-300" href={`#${id}`} key={id}>{title}</a>)}</nav><div className="grid gap-5">{groups.map(([id, title]) => <StockGroup id={id} title={title} items={stock[id]} onUpdate={updateStock} key={id} />)}</div></div></section>;
}
