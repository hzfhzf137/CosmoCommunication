import {
  alcoholInventory,
  cleanerInventory,
  currentStock,
  inkInventory,
  laminationInventory,
} from "./inventoryData.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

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

export function normalizeInventory(inventory) {
  const movements = inventory.movements || [];
  const movementItems = (category) => movements.filter((item) => item.category === category).map((item) => [item.date, item.detail]);
  const stock = { ink: [], consumables: [], finishing: [] };
  (inventory.stockLevels || []).forEach((item) => stock[item.category]?.push({ ...item, id: item.id || item._id }));
  return {
    ink: { ...inkInventory, movements: movementItems("ink") },
    cleaner: { ...cleanerInventory, movements: movementItems("cleaner") },
    lamination: { ...laminationInventory, movements: movementItems("lamination") },
    alcohol: { ...alcoholInventory, usage: movementItems("alcohol") },
    stock: Object.keys(stock).some((key) => stock[key].length) ? stock : currentStock,
  };
}

export async function getInventory() {
  const result = await request("/inventory");
  return { ...result, data: normalizeInventory(result.inventory) };
}

export async function addInventoryMovement(movement) {
  const result = await request("/inventory/movements", { method: "POST", body: JSON.stringify(movement) });
  return { ...result, data: normalizeInventory(result.inventory) };
}

export async function updateStockLevel(id, stock) {
  const result = await request(`/inventory/stock/${id}`, { method: "PUT", body: JSON.stringify(stock) });
  return { ...result, data: normalizeInventory(result.inventory) };
}
