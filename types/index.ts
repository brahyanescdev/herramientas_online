export interface AmortizationRow {
  period: number
  payment: number
  principal: number
  interest: number
  balance: number
}

export interface SimulationResult {
  monthlyPayment: number
  totalPayment: number
  totalInterest: number
  schedule: AmortizationRow[]
}

export interface Simulation {
  id: string
  name: string
  amount: number | null
  termMonths: number | null
  annualRate: number | null
  currency: string
  result: SimulationResult | null
  calculatedAt: string | null
}
