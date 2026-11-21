/* eslint-disable react/prop-types */
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-orange-400 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-orange-500/10 transition hover:bg-orange-300";
const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700";
const inputClass =
  "mt-2 w-full rounded-lg border border-slate-700 bg-[#0d1624] px-3 py-3 text-sm text-slate-100 outline-none transition focus:border-orange-400";

export function Field({ label, as, ...props }) {
  const control = as === "select" ? (
    <select className={inputClass} {...props}>
      <option>2 Color</option>
      <option>4 Color</option>
    </select>
  ) : (
    <input className={inputClass} {...props} />
  );
  return (
    <label className="block text-sm font-semibold text-slate-300">
      {label}
      {control}
    </label>
  );
}

function BookForm({ initial, onSubmit, onCancel, submitLabel, description }) {
  const [form, setForm] = useState(initial);
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };
  return (
    <form
      className="rounded-2xl border border-slate-700/70 bg-[#111b2b] p-5 shadow-xl md:p-7"
      onSubmit={submit}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="Book title"
          name="title"
          value={form.title}
          onChange={update}
          required
          placeholder="e.g. English Workbook"
        />
        <Field
          label="Edition / subtitle"
          name="subtitle"
          value={form.subtitle}
          onChange={update}
          placeholder="e.g. Grade 5 · 1st Term"
        />
        <Field
          label="Pages"
          name="pages"
          value={form.pages}
          onChange={update}
          required
          type="number"
        />
        <Field
          label="Quantity"
          name="quantity"
          value={form.quantity}
          onChange={update}
          required
          type="number"
        />
        <Field
          label="Machine"
          name="machine"
          value={form.machine}
          onChange={update}
          as="select"
        />
        <Field
          label="Forma"
          name="forma"
          value={form.forma}
          onChange={update}
          type="number"
          placeholder="7"
        />
        <Field
          label="Plates"
          name="plates"
          value={form.plates}
          onChange={update}
          type="number"
          placeholder="56"
        />
        <Field
          label="Total daab target"
          name="totalDaab"
          value={form.totalDaab}
          onChange={update}
          required
          type="number"
          placeholder="644000"
        />
      </div>
      <div className="mt-8 flex items-start gap-3 border-t border-slate-700/70 pt-6">
        <span className="rounded-md bg-orange-400/15 px-2 py-1 text-xs font-bold text-orange-300">
          PLAN
        </span>
        <div>
          <h3 className="font-semibold text-slate-100">{description}</h3>
          <p className="mt-1 text-sm text-slate-400">
            Daily daab, ink and supplies can be logged once the job is live.
          </p>
        </div>
      </div>
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <button type="button" className={buttonSecondary} onClick={onCancel}>
          Cancel
        </button>
        <button className={buttonPrimary} type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export function NewBook({ onCreate }) {
  const navigate = useNavigate();
  const [created, setCreated] = useState(false);
  const initial = {
    title: "",
    subtitle: "",
    machine: "2 Color",
    pages: "",
    forma: "",
    plates: "",
    quantity: "",
    totalDaab: "",
  };
  const submit = (form) => {
    onCreate({
      ...form,
      id: Date.now(),
      status: "In progress",
      pages: Number(form.pages),
      forma: Number(form.forma),
      plates: Number(form.plates),
      quantity: Number(form.quantity),
      totalDaab: Number(form.totalDaab),
      ink: [],
      supplies: [],
      production: [],
    });
    setCreated(true);
    setTimeout(() => navigate("/admin/active-jobs"), 800);
  };
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-8">
      <div className="mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
          Job intake
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-100">
          Add a new book
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Set up the production brief.
        </p>
      </div>
      <BookForm
        initial={initial}
        onSubmit={submit}
        onCancel={() => navigate("/admin/dashboard")}
        submitLabel={
          <>
            <FiPlus /> Create book job
          </>
        }
        description="Book details and print plan"
      />
      {created && (
        <p className="mt-4 text-sm font-semibold text-emerald-300">
          Book job created. Opening active jobs…
        </p>
      )}
    </section>
  );
}

export function EditBook({ jobs, onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((item) => String(item.id) === id);
  if (!job)
    return (
      <section className="mx-auto w-full max-w-5xl px-5 py-8">
        <div className="rounded-2xl border border-slate-700 bg-[#111b2b] p-8 text-center">
          <h3 className="text-lg font-bold text-slate-100">Book not found</h3>
          <button
            className={`${buttonPrimary} mt-5`}
            onClick={() => navigate("/admin/active-jobs")}
          >
            Back to jobs
          </button>
        </div>
      </section>
    );
  const initial = {
    title: job.title,
    subtitle: job.subtitle,
    machine: job.machine === "2 Color" ? "4 Color" : job.machine,
    pages: job.pages,
    forma: job.forma,
    plates: job.plates,
    quantity: job.quantity,
    totalDaab: job.totalDaab,
  };
  const submit = (form) => {
    onSave(job.id, {
      ...form,
      machine: form.machine === "2 Color" ? "4 Color" : form.machine,
      pages: Number(form.pages),
      forma: Number(form.forma),
      plates: Number(form.plates),
      quantity: Number(form.quantity),
      totalDaab: Number(form.totalDaab),
    });
    navigate("/admin/active-jobs");
  };
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-8">
      <div className="mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
          Job editing
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-100">
          Edit book details
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Update the production brief without changing daily records.
        </p>
      </div>
      <BookForm
        initial={initial}
        onSubmit={submit}
        onCancel={() => navigate("/admin/active-jobs")}
        submitLabel="Save changes"
        description="Machine and print plan"
      />
    </section>
  );
}
