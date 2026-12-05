/* eslint-disable react/prop-types */
import { InventoryPanel, MovementList } from "./InventoryPanel.jsx";
import { inkInventory } from "./inventoryData.js";

export default function InkInventory({ data = inkInventory }) {
  return <InventoryPanel eyebrow="Ink movements" title="Ink usage history" tone="orange"><div><h3 className="mb-2 text-sm font-bold text-slate-200">Price reference</h3><div className="mb-5 grid gap-2 sm:grid-cols-2">{data.prices.map((item) => <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3" key={item.name}><span className="block text-xs text-slate-500">{item.name}</span><strong className="text-lg text-orange-300">{item.value}</strong></div>)}</div><h3 className="mb-2 text-sm font-bold text-slate-200">Recent movements</h3><MovementList items={data.movements} /></div></InventoryPanel>;
}
