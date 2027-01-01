/* eslint-disable react/prop-types */
import { InventoryPanel, MovementList } from "./InventoryPanel.jsx";

export default function CleanerInventory({ data }) { return <InventoryPanel eyebrow="Consumables" title="Cleaner and oil" tone="blue"><div><h3 className="mb-2 text-sm font-bold text-slate-200">Recent usage</h3><MovementList items={data.movements} /></div></InventoryPanel>; }
