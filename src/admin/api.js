const API_URL = "https://cosmo-communication-backend.vercel.app/api" || "http://localhost:4000/api";

function getToken() {
  return sessionStorage.getItem("cosmo-admin-token");
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) sessionStorage.removeItem("cosmo-admin-token");
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export function loginAdmin(email, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}
function normalizeJob(job) {
  return { ...job, id: job.id || job._id };
}
export async function getJobs() {
  const result = await request("/jobs");
  return { ...result, jobs: result.jobs.map(normalizeJob) };
}
export async function createJob(job) {
  const result = await request("/jobs", {
    method: "POST",
    body: JSON.stringify(job),
  });
  return { ...result, job: normalizeJob(result.job) };
}
export async function updateJob(id, job) {
  const result = await request(`/jobs/${id}`, {
    method: "PUT",
    body: JSON.stringify(job),
  });
  return { ...result, job: normalizeJob(result.job) };
}
export function deleteJob(id) {
  return request(`/jobs/${id}`, { method: "DELETE" });
}
