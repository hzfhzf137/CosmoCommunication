/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import InkInventory from "./InkInventory.jsx";
import CleanerInventory from "./CleanerInventory.jsx";
import LaminationInventory from "./LaminationInventory.jsx";
import AlcoholInventory from "./AlcoholInventory.jsx";
import {
  alcoholInventory,
  cleanerInventory,
  inkInventory,
  laminationInventory,
} from "./inventoryData.js";
import { addInventoryMovement, getInventory } from "./api.js";

const tabs = [
  ["ink", "Ink"],
  ["cleaner", "Cleaner & oil"],
  ["lamination", "Lamination"],
  ["alcohol", "Alcohol"],
];

const fieldClass =
  "rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm text-slate-100 outline-none transition focus:border-orange-400";

function InventoryEntryForm({ onAdd }) {
  const [form, setForm] = useState({ category: "ink", date: "", detail: "" });
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (!form.date.trim() || !form.detail.trim()) return;
    onAdd(form);
    setForm({ ...form, date: "", detail: "" });
  };
  return (
    <form
      className="mb-6 rounded-2xl border border-orange-300/20 bg-orange-400/10 p-4 md:p-5"
      onSubmit={submit}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-100">Add inventory data</p>
          <p className="mt-1 text-xs text-slate-400">
            Add a movement or usage record. It is saved to the protected inventory API.
          </p>
        </div>
        <span className="rounded-full bg-slate-900/40 px-3 py-1 text-xs text-orange-200">
          Frontend only
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-[180px_180px_1fr_auto]">
        <select className={fieldClass} name="category" value={form.category} onChange={update} aria-label="Inventory category">
          <option value="ink">Ink</option>
          <option value="cleaner">Cleaner & oil</option>
          <option value="lamination">Lamination</option>
          <option value="alcohol">Alcohol</option>
        </select>
        <input className={fieldClass} name="date" value={form.date} onChange={update} placeholder="Date, e.g. 5 Dec" aria-label="Inventory date" />
        <input className={fieldClass} name="detail" value={form.detail} onChange={update} placeholder="Describe stock received or used" aria-label="Inventory details" />
        <button className="rounded-lg bg-orange-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-orange-300" type="submit">Add entry</button>
      </div>
    </form>
  );
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState({ ink: inkInventory, cleaner: cleanerInventory, lamination: laminationInventory, alcohol: alcoholInventory });
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    getInventory().then((result) => setInventory(result.data)).catch((error) => setLoadError(error.message));
  }, []);
  const addEntry = async ({ category, date, detail }) => {
    try {
      const result = await addInventoryMovement({ category, date, detail });
      setInventory(result.data);
      setLoadError("");
    } catch (error) {
      setLoadError(error.message);
    }
  };
  return (
    <section className="min-h-[calc(100vh-80px)] bg-[#0b111d] px-5 py-8 text-[#f2f5fa] lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Stock control</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-100">Inventory</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">Review and update ink, cleaning supplies, lamination material and alcohol across the production floor.</p>
          </div>
          <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">Live stock workspace</span>
        </div>
        <nav className="sticky top-0 z-10 mb-6 flex gap-2 overflow-x-auto rounded-xl border border-slate-700/70 bg-[#111b2b]/95 p-2 backdrop-blur" aria-label="Inventory sections">
          {tabs.map(([id, label]) => <a className="shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-orange-300" href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        {loadError && <p className="mb-5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{loadError}. Showing sample data until the backend inventory is available.</p>}
        <InventoryEntryForm onAdd={addEntry} />
        <div className="grid gap-5">
          <div id="ink"><InkInventory data={inventory.ink} /></div>
          <div id="cleaner"><CleanerInventory data={inventory.cleaner} /></div>
          <div id="lamination"><LaminationInventory data={inventory.lamination} /></div>
          <div id="alcohol"><AlcoholInventory data={inventory.alcohol} /></div>
        </div>
      </div>
    </section>
  );
}
