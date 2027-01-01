import { useEffect, useState } from "react";
import EmployeeForm from "./EmployeeForm.jsx";
import EmployeeList from "./EmployeeList.jsx";
import { createEmployee, deleteEmployee, getEmployees } from "./api.js";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  useEffect(() => { getEmployees().then((result) => setEmployees(result.employees)).catch((err) => setError(err.message)).finally(() => setLoading(false)); }, []);
  const addEmployee = async (employee) => { setSaving(true); setError(""); try { const result = await createEmployee(employee); setEmployees((current) => [result.employee, ...current]); } catch (err) { setError(err.message); } finally { setSaving(false); } };
  const removeEmployee = async (id) => { if (!window.confirm("Delete this employee? Existing salary records will remain.")) return; setError(""); try { await deleteEmployee(id); setEmployees((current) => current.filter((employee) => employee.id !== id)); } catch (err) { setError(err.message); } };
  return <section className="min-h-[calc(100vh-80px)] bg-[#0b111d] px-5 py-8 text-[#f2f5fa] lg:px-8"><div className="mx-auto grid w-full max-w-7xl gap-5"><div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">Payroll control</p><h1 className="mt-2 text-3xl font-bold text-slate-100">Employees</h1><p className="mt-2 text-sm text-slate-400">Manage employees, roles, machines and monthly base salaries.</p></div>{error && <div className="rounded-lg border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm text-red-300">{error}</div>}{loading ? <div className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-8 text-center text-sm text-slate-400">Loading employees...</div> : <><EmployeeForm onSave={addEmployee} saving={saving} /><EmployeeList employees={employees} onDelete={removeEmployee} /></>}</div></section>;
}
