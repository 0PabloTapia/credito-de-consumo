// Lógica de cálculo del crédito de consumo (sistema francés / cuota fija)
// Sin backend: todo se calcula en el cliente con tasas demo del banco.

// Devuelve la tasa anual en función del monto y plazo (mockup demo).
// Más monto y menos plazo => mejor tasa.
export function getAnnualRate(amount, months) {
  let rate;
  if (amount < 500_000) rate = 0.34;
  else if (amount < 1_500_000) rate = 0.295;
  else if (amount < 4_000_000) rate = 0.245;
  else if (amount < 10_000_000) rate = 0.205;
  else rate = 0.179;

  if (months > 60) rate += 0.025;
  else if (months > 36) rate += 0.015;
  else if (months > 24) rate += 0.008;
  else if (months <= 6) rate -= 0.005;

  return Math.max(0.07, rate);
}

// Cuota fija con sistema francés.
// monthlyRate en decimal (ej. 0.025), n en meses.
function frenchPayment(principal, monthlyRate, n) {
  if (n <= 0) return 0;
  if (monthlyRate === 0) return principal / n;
  const f = Math.pow(1 + monthlyRate, n);
  return (principal * monthlyRate * f) / (f - 1);
}

// Genera el calendario de pagos.
// graceMonths: meses de NO pago al inicio. El interés capitaliza
// (se suma al capital) durante esos meses; luego se amortiza en `months` cuotas.
// Total de meses del cronograma = graceMonths + months.
export function buildSchedule({ amount, months, graceMonths = 0, annualRate }) {
  const monthlyRate = annualRate / 12;
  let balance = amount;
  const rows = [];
  const startDate = new Date();
  startDate.setDate(1);

  // Período de gracia: no se paga, el interés capitaliza.
  for (let i = 1; i <= graceMonths; i++) {
    const interest = balance * monthlyRate;
    balance += interest;
    const d = new Date(startDate);
    d.setMonth(d.getMonth() + i);
    rows.push({
      n: i,
      date: d,
      payment: 0,
      interest,
      principal: 0,
      capitalized: interest,
      balance,
      type: 'gracia',
    });
  }

  const balanceAfterGrace = balance;
  const payment = frenchPayment(balance, monthlyRate, months);

  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    const principalPaid = payment - interest;
    balance -= principalPaid;
    const d = new Date(startDate);
    d.setMonth(d.getMonth() + graceMonths + i);
    rows.push({
      n: graceMonths + i,
      date: d,
      payment,
      interest,
      principal: principalPaid,
      capitalized: 0,
      balance: Math.max(0, balance),
      type: 'cuota',
    });
  }

  const totalPaid = payment * months;
  const totalInterest = totalPaid - amount;

  return {
    payment,
    schedule: rows,
    totalPaid,
    totalInterest,
    balanceAfterGrace,
    monthlyRate,
  };
}

export function formatCLP(value) {
  if (value == null || isNaN(value)) return '$0';
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function formatNumber(value) {
  if (value == null || isNaN(value)) return '0';
  return new Intl.NumberFormat('es-CL').format(Math.round(value));
}

export function formatPercent(value) {
  return `${(value * 100).toFixed(2)}%`;
}

export function formatMonthYear(date) {
  return new Intl.DateTimeFormat('es-CL', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

// Configuración de límites del simulador
export const LOAN_CONFIG = {
  amount: { min: 200_000, max: 30_000_000, step: 50_000 },
  months: { min: 3, max: 72, step: 1 },
  graceMonths: { min: 0, max: 2, step: 1 },
};
