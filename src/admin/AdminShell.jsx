/* eslint-disable react/prop-types */
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiClipboard,
  FiCheckCircle,
  FiClock,
  FiGrid,
  FiLayers,
  FiLogOut,
  FiPackage,
  FiPlus,
  FiSettings,
  FiTool,
  FiTruck,
  FiDollarSign,
  FiUsers,
} from "react-icons/fi";

const navItems = [
  ["dashboard", "Overview", FiGrid],
  ["new-book", "Add new book", FiPlus],
  ["active-jobs", "Active jobs", FiClock],
  ["completed-jobs", "Completed jobs", FiCheckCircle],
  ["inventory", "Inventory", FiPackage],
  ["current-stock", "Current stock", FiLayers],
  ["employees", "Employees", FiUsers],
  ["salary", "Salary", FiDollarSign],
  ["salary-records", "Salary records", FiClipboard],
];
const primary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-orange-500/10 transition hover:bg-orange-300";

function Stat({ icon: Icon, label, value, tone }) {
  const tones = {
    orange: "bg-orange-400/10 text-orange-300",
    blue: "bg-blue-400/10 text-blue-300",
    green: "bg-emerald-400/10 text-emerald-300",
    purple: "bg-violet-400/10 text-violet-300",
  };
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5">
      <div
        className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}
      >
        <Icon />
      </div>
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <strong className="mt-1 block text-2xl text-slate-100">{value}</strong>
      </div>
    </div>
  );
}
function MachineCard({ color, name, job }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-700/70 py-4 last:border-0">
      <div
        className={`grid h-9 w-9 place-items-center rounded-lg ${color === "orange" ? "bg-orange-400/10 text-orange-300" : "bg-blue-400/10 text-blue-300"}`}
      >
        <FiTool />
      </div>
      <div className="min-w-0 flex-1">
        <strong className="block text-sm text-slate-100">{name}</strong>
        <span className="flex items-center gap-1 truncate text-xs text-slate-400">
          <i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {job ? job.title : "Available"}
        </span>
      </div>
      <b className="text-xs font-medium text-emerald-300">
        {job ? "Running" : "Idle"}
      </b>
    </div>
  );
}
function JobRow({ job }) {
  const latest = job.production[job.production.length - 1];
  const progress = Math.min(
    100,
    Math.round(
      (job.production.reduce(
        (sum, row) => sum + Number(String(row.amount).replace(/,/g, "")),
        0,
      ) /
        job.totalDaab) *
        100,
    ),
  );
  return (
    <div className="flex gap-3 border-b border-slate-700/70 py-4 last:border-0">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-400/10 text-blue-300">
        <FiBookOpen />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <strong className="text-sm text-slate-100">{job.title}</strong>
          <span className="rounded-full bg-blue-400/10 px-2 py-1 text-[10px] text-blue-300">
            {job.machine}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          {job.subtitle} · Started {job.startDate}
        </span>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-700">
          <i
            className="block h-full rounded-full bg-orange-400"
            style={{ width: `${progress}%` }}
          />
        </div>
        <small className="text-xs text-slate-500">
          {progress}% complete · latest {latest?.amount || "0"} daab
        </small>
      </div>
      <div className="text-right">
        <strong className="text-sm text-slate-100">
          {job.totalDaab.toLocaleString()}
        </strong>
        <span className="block text-[10px] text-slate-500">total daab</span>
      </div>
    </div>
  );
}

function Dashboard({ jobs, activeJobs, completedJobs }) {
  const totalToday = activeJobs
    .flatMap((job) => job.production)
    .filter((entry) => entry.date === "19 Nov 2026")
    .reduce(
      (sum, entry) => sum + Number(String(entry.amount).replace(/,/g, "")),
      0,
    );
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
            Thursday, 20 November 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-100">
            Production overview
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Track every book from the first plate to the final daab.
          </p>
        </div>
        <a className={primary} href="/admin/new-book">
          <FiPlus /> New book job
        </a>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          icon={FiBookOpen}
          label="Active books"
          value={activeJobs.length}
          tone="orange"
        />
        <Stat
          icon={FiTruck}
          label="Today's daab"
          value={totalToday.toLocaleString()}
          tone="blue"
        />
        <Stat
          icon={FiCheckCircle}
          label="Completed jobs"
          value={completedJobs.length}
          tone="green"
        />
        <Stat
          icon={FiTool}
          label="Machines running"
          value="2 / 2"
          tone="purple"
        />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                Live production
              </p>
              <h3 className="mt-1 font-bold text-slate-100">Current jobs</h3>
            </div>
            <a
              className="text-sm font-semibold text-orange-300"
              href="/admin/active-jobs"
            >
              View all →
            </a>
          </div>
          {activeJobs.map((job) => (
            <JobRow job={job} key={job.id} />
          ))}
        </div>
        <div className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                Floor status
              </p>
              <h3 className="mt-1 font-bold text-slate-100">Machines</h3>
            </div>
            <FiSettings className="text-slate-500" />
          </div>
          <MachineCard
            color="orange"
            name="2 Color machine"
            job={jobs.find(
              (job) => job.machine === "2 Color" && job.status !== "Completed",
            )}
          />
          <MachineCard
            color="blue"
            name="4 Color machine"
            job={jobs.find(
              (job) => job.machine === "4 Color" && job.status !== "Completed",
            )}
          />
        </div>
      </div>
    </section>
  );
}

export default function AdminShell({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileNav, setMobileNav] = useState(false);
  const logout = () => {
    sessionStorage.removeItem("cosmo-admin-token");
    navigate("/admin/login");
  };
  return (
    <div className="min-h-screen bg-[#0b111d] text-[#f2f5fa]">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-slate-800 bg-[#090f19] p-5 transition-transform lg:translate-x-0 print:hidden ${mobileNav ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 pb-6">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-300 to-orange-500 font-bold text-slate-900">
            CC
          </div>
          <div>
            <strong className="block text-slate-100">Cosmo</strong>
            <span className="text-xs text-slate-500">Production admin</span>
          </div>
        </div>
        <nav className="mt-6 space-y-2">
          {navItems.map(([path, label, Icon]) => (
            <button
              key={path}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${location.pathname.endsWith(path) ? "bg-slate-800 text-orange-300" : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"}`}
              onClick={() => {
                navigate(`/admin/${path}`);
                setMobileNav(false);
              }}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 space-y-2 border-t border-slate-800 pt-5">
          <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-slate-400">
            <FiSettings />
            Settings
          </button>
          <button
            className="flex w-full items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-slate-100"
            onClick={logout}
          >
            <FiLogOut />
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-h-screen lg:pl-64 print:pl-0">
        <header className="flex items-center justify-between border-b border-slate-800 bg-[#0d1523] px-5 py-5 lg:px-8 print:hidden">
          <button
            className="text-2xl text-slate-300 lg:hidden"
            onClick={() => setMobileNav(!mobileNav)}
          >
            ☰
          </button>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
              Operations / {location.pathname.split("/").pop()}
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-100">
              {location.pathname.endsWith("dashboard")
                ? "Good morning, Admin"
                : navItems.find(([path]) =>
                    location.pathname.endsWith(path),
                  )?.[1]}
            </h2>
          </div>
          <div className="hidden items-center gap-3 text-xs text-slate-400 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Production floor online
            <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-700 font-bold text-slate-200">
              A
            </span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

export { Dashboard };
