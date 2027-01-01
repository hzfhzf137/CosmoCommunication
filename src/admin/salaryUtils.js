export function calculateSalary(employee, inputs) {
  const salary = Number(employee.salary) || 0;
  const overtimeHours = Number(inputs.overtimeHours) || 0;
  const khoraiyan = Number(inputs.khoraiyan) || 0;
  const absents = Number(inputs.absents) || 0;
  const advance = Number(inputs.advance) || 0;
  const dailySalary = salary / 30;
  const overtimeRate = dailySalary / 6;
  const khoraiyanRate = employee.role === "Machine man" ? 350 : 250;
  const overtimePay = overtimeHours * overtimeRate;
  const khoraiyanPay = khoraiyan * khoraiyanRate;
  const absentDeduction = absents * dailySalary;
  return { salary, overtimeHours, khoraiyan, absents, advance, dailySalary, overtimeRate, khoraiyanRate, overtimePay, khoraiyanPay, absentDeduction, netSalary: salary + overtimePay + khoraiyanPay - absentDeduction - advance };
}

export function money(value) {
  return `Rs ${Math.round(Number(value) || 0).toLocaleString()}`;
}
