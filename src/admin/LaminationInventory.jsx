/* eslint-disable react/prop-types */
import { InventoryPanel, MovementList } from "./InventoryPanel.jsx";

export default function LaminationInventory({ data }) { return <InventoryPanel eyebrow="Finishing movements" title="Lamination history" tone="purple"><div><h3 className="mb-2 text-sm font-bold text-slate-200">Recent stock movement</h3><MovementList items={data.movements} /></div></InventoryPanel>; }
