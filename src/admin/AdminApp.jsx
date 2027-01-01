import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import AdminLogin from "./AdminAuth.jsx";
import AdminShell, { Dashboard } from "./AdminShell.jsx";
import { EditBook, NewBook } from "./AdminForms.jsx";
import { JobList } from "./AdminJobs.jsx";
import InventoryPage from "./InventoryPage.jsx";
import CurrentStockPage from "./CurrentStockPage.jsx";
import EmployeesPage from "./EmployeesPage.jsx";
import SalaryPage from "./SalaryPage.jsx";
import SalaryRecordsPage from "./SalaryRecordsPage.jsx";
import {
  createJob,
  deleteJob,
  getJobs,
  updateJob as updateJobApi,
} from "./api.js";

function AdminRoutes() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    getJobs()
      .then((result) => setJobs(result.jobs))
      .catch((error) => {
        if (
          error.message === "Authentication required" ||
          error.message === "Invalid or expired token"
        )
          navigate("/admin/login");
        else setLoadError(error.message);
      });
  }, [navigate]);
  const activeJobs = jobs.filter((job) => job.status !== "Completed");
  const completedJobs = jobs.filter((job) => job.status === "Completed");
  const updateJob = async (id, updater) => {
    const current = jobs.find((job) => String(job.id) === String(id));
    if (!current) return;
    try {
      const result = await updateJobApi(current.id, updater(current));
      setJobs((existing) =>
        existing.map((job) =>
          String(job.id) === String(id) ? result.job : job,
        ),
      );
    } catch (error) {
      setLoadError(error.message);
    }
  };
  const removeJob = async (id) => {
    const current = jobs.find((job) => String(job.id) === String(id));
    if (
      !current ||
      !window.confirm(
        `Delete “${current.title}” permanently? This will also remove its production and stock records.`,
      )
    )
      return;
    try {
      await deleteJob(current.id);
      setJobs((existing) =>
        existing.filter((job) => String(job.id) !== String(id)),
      );
    } catch (error) {
      setLoadError(error.message);
    }
  };
  const addJob = async (job) => {
    try {
      const result = await createJob(job);
      setJobs((current) => [result.job, ...current]);
    } catch (error) {
      setLoadError(error.message);
    }
  };
  const updateRecord = (id, type, index, record) =>
    updateJob(id, (job) => ({
      ...job,
      [type]: job[type].map((item, itemIndex) =>
        itemIndex === index ? record : item,
      ),
    }));
  const addRecord = (id, type, record) =>
    updateJob(id, (job) => ({ ...job, [type]: [...job[type], record] }));
  return (
    <AdminShell>
      {loadError && (
        <div className="mx-auto mt-4 max-w-7xl rounded-lg border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm text-red-300">
          {loadError}
        </div>
      )}
      <Routes>
        <Route path="/" element={<Navigate to="dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <Dashboard
              jobs={jobs}
              activeJobs={activeJobs}
              completedJobs={completedJobs}
            />
          }
        />
        <Route path="new-book" element={<NewBook onCreate={addJob} />} />
        <Route
          path="edit/:id"
          element={
            <EditBook
              jobs={jobs}
              onSave={(id, changes) =>
                updateJob(id, (job) => ({ ...job, ...changes }))
              }
            />
          }
        />
        <Route
          path="active-jobs"
          element={
            <JobList
              jobs={activeJobs}
              active
              onComplete={(id) =>
                updateJob(id, (job) => ({
                  ...job,
                  status: "Completed",
                  endDate: new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }),
                }))
              }
              onDelete={removeJob}
              onRecord={addRecord}
              onUpdateRecord={updateRecord}
            />
          }
        />
        <Route
          path="completed-jobs"
          element={
            <JobList
              jobs={completedJobs}
              onDelete={removeJob}
              onRecord={addRecord}
              onUpdateRecord={updateRecord}
            />
          }
        />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="current-stock" element={<CurrentStockPage />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="salary" element={<SalaryPage />} />
        <Route path="salary-records" element={<SalaryRecordsPage />} />
      </Routes>
    </AdminShell>
  );
}

export default function AdminApp() {
  const isAuth = sessionStorage.getItem("cosmo-admin-token");
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route
        path="*"
        element={
          isAuth ? <AdminRoutes /> : <Navigate to="/admin/login" replace />
        }
      />
    </Routes>
  );
}
