/* eslint-disable react/prop-types */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiCheckCircle,
  FiClipboard,
  FiDroplet,
  FiTool,
} from "react-icons/fi";

const primary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-orange-500/10 transition hover:bg-orange-300";
const secondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700";
const control =
  "rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm text-slate-100 outline-none transition focus:border-orange-400";

export function RecordForm({ type, initialRecord, onSave, onCancel }) {
  const [form, setForm] = useState({
    date: initialRecord?.date || "20 Nov 2026",
    amount: initialRecord?.amount || "",
    yellowBlack: initialRecord?.yellowBlack || "",
    blueMagenta: initialRecord?.blueMagenta || "",
    detail: initialRecord?.detail || "",
  });
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    if (!form.amount && !form.yellowBlack && !form.blueMagenta && !form.detail)
      return;
    const production = { ...form };
    delete production.detail;
    onSave(type === "production" ? production : form);
  };
  return (
    <form
      className="my-2 flex flex-wrap gap-2 rounded-xl border border-slate-600 bg-[#17263a] p-3"
      onSubmit={submit}
    >
      <input
        className={control}
        name="date"
        value={form.date}
        onChange={update}
        aria-label="Record date"
      />
      {type === "production" ? (
        <>
          <input
            className={control}
            name="amount"
            value={form.amount}
            onChange={update}
            placeholder="Total production"
            aria-label="Total production"
          />
          <input
            className={control}
            name="yellowBlack"
            value={form.yellowBlack}
            onChange={update}
            placeholder="Yellow / black"
            aria-label="Yellow and black quantity"
          />
          <input
            className={`${control} min-w-44 flex-1`}
            name="blueMagenta"
            value={form.blueMagenta}
            onChange={update}
            placeholder="Blue / magenta"
            aria-label="Blue and magenta quantity"
          />
        </>
      ) : (
        <input
          className={`${control} min-w-52 flex-1`}
          name="detail"
          value={form.detail}
          onChange={update}
          placeholder="Describe materials used"
          aria-label="Record details"
        />
      )}
      <button className={primary} type="submit">
        Save
      </button>
      {onCancel && (
        <button className={secondary} type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <span className="block text-xs text-slate-500">{label}</span>
      <strong className="mt-1 block text-lg text-slate-100">
        {value || "—"}
      </strong>
    </div>
  );
}

function JobDetail({
  job,
  onComplete,
  onDelete,
  onRecord,
  onUpdateRecord,
  active,
}) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("production");
  const [editingIndex, setEditingIndex] = useState(null);
  const total = job.production.reduce(
    (sum, row) => sum + Number(String(row.amount).replace(/,/g, "")),
    0,
  );
  return (
    <div className="min-w-0 rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5 shadow-xl md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-700/70 pb-6">
        <div>
          <span className="rounded-full bg-blue-400/10 px-3 py-1 text-xs font-semibold text-blue-300">
            {job.machine} machine
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-100">
            {job.title}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {job.subtitle} · {job.status}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {active && (
            <button
              className={secondary}
              onClick={() => navigate(`/admin/edit/${job.id}`)}
            >
              Edit book
            </button>
          )}
          {active && onDelete && (
            <button
              className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/20"
              onClick={() => onDelete(job.id)}
            >
              Delete book
            </button>
          )}
          {job.status === "In progress" && (
            <button className={primary} onClick={() => onComplete(job.id)}>
              <FiCheckCircle /> Mark completed
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5 border-b border-slate-700/70 py-6 sm:grid-cols-4">
        <Metric label="Pages" value={job.pages} />
        <Metric label="Farma" value={job.forma} />
        <Metric label="Plates" value={job.plates} />
        <Metric
          label="Target production"
          value={job.totalDaab.toLocaleString()}
        />
      </div>
      <div className="mt-5 flex gap-5 overflow-x-auto border-b border-slate-700/70">
        {[
          ["production", "Daily production", FiClipboard],
          ["ink", "Ink usage", FiDroplet],
          ["supplies", "Cleaner & oil", FiTool],
        ].map(([id, label, Icon]) => (
          <button
            className={`flex shrink-0 items-center gap-2 border-b-2 px-2 pb-3 text-sm font-semibold ${tab === id ? "border-orange-400 text-orange-300" : "border-transparent text-slate-400 hover:text-slate-200"}`}
            onClick={() => {
              setTab(id);
              setEditingIndex(null);
            }}
            key={id}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>
      <div className="divide-y divide-slate-700/70">
        {(job[tab] || []).length ? (
          job[tab].map((record, index) =>
            editingIndex === index ? (
              <RecordForm
                key={`${record.date}-${index}`}
                type={tab}
                initialRecord={record}
                onSave={(updated) => {
                  onUpdateRecord(job.id, tab, index, updated);
                  setEditingIndex(null);
                }}
                onCancel={() => setEditingIndex(null)}
              />
            ) : (
              <div
                className="flex flex-wrap items-center gap-3 py-5"
                key={`${record.date}-${index}`}
              >
                <span className="w-24 text-xs font-medium text-slate-500">
                  {record.date}
                </span>
                <strong className="text-sm text-orange-300">
                  {record.amount || <FiDroplet />}
                </strong>
                <div className="flex flex-1 flex-wrap gap-2">
                  {tab === "production" && record.yellowBlack && (
                    <b className="rounded-md border border-yellow-300/30 bg-yellow-400/10 px-2 py-1 text-xs text-yellow-200">
                      Yellow / black{" "}
                      <em className="not-italic text-white">
                        {record.yellowBlack}
                      </em>
                    </b>
                  )}
                  {tab === "production" && record.blueMagenta && (
                    <b className="rounded-md border border-blue-300/30 bg-blue-400/10 px-2 py-1 text-xs text-blue-200">
                      Blue / magenta{" "}
                      <em className="not-italic text-white">
                        {record.blueMagenta}
                      </em>
                    </b>
                  )}
                  {tab !== "production" && (
                    <span className="w-full text-sm font-semibold text-slate-200">
                      {record.detail || "No description added"}
                    </span>
                  )}
                </div>
                {active && (
                  <button
                    className="rounded-md border border-slate-600 bg-slate-800 px-3 py-1 text-xs font-semibold text-orange-300 hover:bg-slate-700"
                    onClick={() => setEditingIndex(index)}
                  >
                    Edit
                  </button>
                )}
              </div>
            ),
          )
        ) : (
          <p className="py-6 text-sm text-slate-500">
            No {tab} records have been logged for this job yet.
          </p>
        )}
      </div>
      {active && editingIndex === null && (
        <RecordForm
          type={tab}
          onSave={(record) => onRecord(job.id, tab, record)}
        />
      )}
      {tab === "production" && (
        <div className="mt-5 flex flex-wrap gap-8 border-t border-slate-700/70 pt-5 text-xs text-slate-500">
          <span>
            Total logged{" "}
            <strong className="ml-2 text-slate-100">
              {total.toLocaleString()} daab
            </strong>
          </span>
          <span>
            Started{" "}
            <strong className="ml-2 text-slate-100">{job.startDate}</strong>
          </span>
        </div>
      )}
    </div>
  );
}

export function JobList({
  jobs,
  onComplete,
  onDelete,
  onRecord,
  onUpdateRecord,
  active = false,
}) {
  const [selected, setSelected] = useState(jobs[0]?.id);
  const job = jobs.find((item) => item.id === selected) || jobs[0];
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-8">
      <div className="mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
          Production records
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-100">
          {active ? "Active jobs" : "Completed jobs"}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {active
            ? "Update daily output and review the live production brief."
            : "A searchable history of finished book production jobs."}
        </p>
      </div>
      {!jobs.length ? (
        <div className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-12 text-center text-slate-400">
          <FiCheckCircle className="mx-auto mb-3 text-3xl text-emerald-300" />
          <h3 className="font-bold text-slate-100">No jobs here yet</h3>
          <p className="mt-2 text-sm">
            Completed jobs will appear here after you close a production run.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[270px_1fr]">
          <div className="h-fit rounded-2xl border border-slate-700/70 bg-[#111b2b] p-2">
            {jobs.map((item) => (
              <button
                className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${item.id === (job?.id || selected) ? "bg-slate-700/70" : "hover:bg-slate-800"}`}
                onClick={() => setSelected(item.id)}
                key={item.id}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-400/10 text-blue-300">
                  <FiBookOpen />
                </span>
                <span className="min-w-0">
                  <strong className="block truncate text-sm text-slate-100">
                    {item.title}
                  </strong>
                  <small className="text-xs text-slate-500">
                    {item.machine} · {item.status}
                  </small>
                </span>
                <span className="ml-auto text-slate-500">→</span>
              </button>
            ))}
          </div>
          {job && (
            <JobDetail
              job={job}
              onComplete={onComplete}
              onDelete={onDelete}
              onRecord={onRecord}
              onUpdateRecord={onUpdateRecord}
              active={active}
            />
          )}
        </div>
      )}
    </section>
  );
}
