/* eslint-disable react/prop-types */
import { useState } from "react";
import { calculateSalary, money } from "./salaryUtils.js";

const inputClass = "mt-2 w-full rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm text-slate-100 outline-none transition focus:border-orange-400";

function getMonthOptions() {
  return Array.from({ length: 25 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - 12 + index);
    return {
      value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      label: date.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    };
  });
}

export default function SalaryGenerationForm({ employees, onGenerate }) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id || "");
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [inputs, setInputs] = useState({ overtimeHours: "", khoraiyan: "", absents: "", advance: "" });
  const employee = employees.find((item) => item.id === employeeId);
  const update = (event) => setInputs({ ...inputs, [event.target.name]: event.target.value });
  const submit = (event) => { event.preventDefault(); if (!employee) return; onGenerate({ employeeId, month, overtimeHours: Number(inputs.overtimeHours) || 0, khoraiyan: Number(inputs.khoraiyan) || 0, absents: Number(inputs.absents) || 0, advance: Number(inputs.advance) || 0 }); setInputs({ overtimeHours: "", khoraiyan: "", absents: "", advance: "" }); };
  const preview = employee ? calculateSalary(employee, inputs) : null;
  return <section className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5 shadow-xl md:p-6"><div className="mb-5"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Monthly payroll</p><h2 className="mt-1 text-xl font-bold text-slate-100">Generate salary</h2><p className="mt-2 text-sm text-slate-400">Enter overtime, khorakian, absents and any advance for the selected month.</p></div>{employees.length === 0 ? <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-500">Add an employee first before generating salary.</div> : <form onSubmit={submit}><div className="grid gap-4 md:grid-cols-2"><label className="text-sm font-semibold text-slate-300">Employee<select className={inputClass} value={employeeId} onChange={(event) => setEmployeeId(event.target.value)}>{employees.map((item) => <option value={item.id} key={item.id}>{item.name} · {item.role}</option>)}</select></label><label className="text-sm font-semibold text-slate-300">Salary month<select className={inputClass} value={month} onChange={(event) => setMonth(event.target.value)} required>{getMonthOptions().map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label><label className="text-sm font-semibold text-slate-300">Overtime in hours<input className={inputClass} name="overtimeHours" type="number" min="0" step="0.5" value={inputs.overtimeHours} onChange={update} placeholder="e.g. 4" /></label><label className="text-sm font-semibold text-slate-300">Khorakian<input className={inputClass} name="khoraiyan" type="number" min="0" step="1" value={inputs.khoraiyan} onChange={update} placeholder="Number of khorakian" /></label><label className="text-sm font-semibold text-slate-300">Absents<input className={inputClass} name="absents" type="number" min="0" step="1" value={inputs.absents} onChange={update} placeholder="Absent days" /></label><label className="text-sm font-semibold text-slate-300">Advance deduction<input className={inputClass} name="advance" type="number" min="0" step="1" value={inputs.advance} onChange={update} placeholder="Advance taken" /></label></div>{preview && <div className="mt-5 grid gap-3 rounded-xl border border-slate-700 bg-slate-800/50 p-4 sm:grid-cols-5"><div><span className="block text-xs text-slate-500">Overtime pay</span><strong className="text-sm text-emerald-300">+{money(preview.overtimePay)}</strong></div><div><span className="block text-xs text-slate-500">Khorakian pay</span><strong className="text-sm text-emerald-300">+{money(preview.khoraiyanPay)}</strong></div><div><span className="block text-xs text-slate-500">Absent deduction</span><strong className="text-sm text-red-300">-{money(preview.absentDeduction)}</strong></div><div><span className="block text-xs text-slate-500">Advance</span><strong className="text-sm text-red-300">-{money(preview.advance)}</strong></div><div><span className="block text-xs text-slate-500">Net salary</span><strong className="text-lg text-orange-300">{money(preview.netSalary)}</strong></div></div>}<button className="mt-6 rounded-lg bg-orange-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-orange-300" type="submit">Generate salary</button></form>}</section>;
}
