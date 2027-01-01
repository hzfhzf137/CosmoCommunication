/* eslint-disable react/prop-types */
import { InventoryPanel, MovementList } from "./InventoryPanel.jsx";

export default function AlcoholInventory({ data }) { return <InventoryPanel eyebrow="Finishing usage" title="Alcohol usage history" tone="emerald"><div><h3 className="mb-2 text-sm font-bold text-slate-200">Usage</h3><MovementList items={data.usage} /></div></InventoryPanel>; }
