import type { AmortizationRow, SimulationResult } from '~/types'

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export function calcPMT(amount: number, termMonths: number, annualRate: number): number {
  const r = annualRate / 100 / 12
  if (r === 0) return round2(amount / termMonths)
  const factor = Math.pow(1 + r, termMonths)
  return round2((amount * r * factor) / (factor - 1))
}

export function buildSchedule(
  amount: number,
  termMonths: number,
  annualRate: number,
): AmortizationRow[] {
  const r = annualRate / 100 / 12
  const pmt = calcPMT(amount, termMonths, annualRate)
  const rows: AmortizationRow[] = []
  let balance = amount

  for (let i = 1; i <= termMonths; i++) {
    const interest = round2(balance * r)
    const principal = i === termMonths ? round2(balance) : round2(pmt - interest)
    balance = i === termMonths ? 0 : round2(balance - principal)

    rows.push({ period: i, payment: pmt, principal, interest, balance })
  }
  return rows
}

export function calculateSimulation(
  amount: number,
  termMonths: number,
  annualRate: number,
): SimulationResult {
  const schedule = buildSchedule(amount, termMonths, annualRate)
  const monthlyPayment = calcPMT(amount, termMonths, annualRate)
  const totalPayment = round2(schedule.reduce((s, r) => s + r.payment, 0))
  const totalInterest = round2(schedule.reduce((s, r) => s + r.interest, 0))
  return { monthlyPayment, totalPayment, totalInterest, schedule }
}
