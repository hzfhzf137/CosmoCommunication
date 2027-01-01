import { useEffect, useState } from "react";
import SalaryGenerationForm from "./SalaryGenerationForm.jsx";
import { createSalaryRecord, getEmployees, getSalaryRecords } from "./api.js";

export default function SalaryPage() {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { Promise.all([getEmployees(), getSalaryRecords()]).then(([employeeResult, recordResult]) => { setEmployees(employeeResult.employees); setRecords(recordResult.records); }).catch((err) => setError(err.message)).finally(() => setLoading(false)); }, []);
  const generate = async (input) => { setError(""); try { const result = await createSalaryRecord(input); setRecords((current) => [result.record, ...current]); } catch (err) { setError(err.message); } };
  return <section className="min-h-[calc(100vh-80px)] bg-[#0b111d] px-5 py-8 text-[#f2f5fa] lg:px-8"><div className="mx-auto grid w-full max-w-7xl gap-5"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Payroll control</p><h1 className="mt-2 text-3xl font-bold text-slate-100">Salary generation</h1><p className="mt-2 text-sm text-slate-400">Create the monthly salary record for an employee.</p></div><a className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-700" href="/admin/salary-records">View salary records</a></div>{error && <div className="rounded-lg border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm text-red-300">{error}</div>}{loading ? <div className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-8 text-center text-sm text-slate-400">Loading payroll...</div> : <><SalaryGenerationForm employees={employees} onGenerate={generate} /><p className="text-center text-xs text-slate-500">{records.length} salary record{records.length === 1 ? "" : "s"} saved in the database.</p></>}</div></section>;
}
