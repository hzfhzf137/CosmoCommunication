const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

function getToken() {
  return sessionStorage.getItem("cosmo-admin-token");
}

async function request(path, options = {}, attempts = 3) {
  try {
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
  } catch (error) {
    if (error instanceof TypeError && attempts > 1) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return request(path, options, attempts - 1);
    }
    if (error instanceof TypeError) throw new Error("Unable to connect to the backend. Make sure the backend server is running on port 4000.");
    throw error;
  }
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
    ink: { prices: [], movements: movementItems("ink") },
    cleaner: { movements: movementItems("cleaner") },
    lamination: { movements: movementItems("lamination") },
    alcohol: { usage: movementItems("alcohol") },
    stock,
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

function normalizeEmployee(employee) {
  return { ...employee, id: employee.id || employee._id };
}

function normalizeSalaryRecord(record) {
  return { ...record, id: record.id || record._id, employeeId: record.employeeId || record.employee?._id };
}

export async function getEmployees() {
  const result = await request("/salary/employees");
  return { ...result, employees: result.employees.map(normalizeEmployee) };
}

export async function createEmployee(employee) {
  const result = await request("/salary/employees", { method: "POST", body: JSON.stringify(employee) });
  return { ...result, employee: normalizeEmployee(result.employee) };
}

export function deleteEmployee(id) {
  return request(`/salary/employees/${id}`, { method: "DELETE" });
}

export async function getSalaryRecords() {
  const result = await request("/salary/records");
  return { ...result, records: result.records.map(normalizeSalaryRecord) };
}

export async function createSalaryRecord(input) {
  const result = await request("/salary/records", { method: "POST", body: JSON.stringify(input) });
  return { ...result, record: normalizeSalaryRecord(result.record) };
}
