import type { Simulation } from '~/types'

export function useExcel() {
  async function exportToExcel(simulation: Simulation, locale: string) {
    if (!simulation.result) return

    const XLSX = await import('xlsx')

    const isEs = locale === 'es'
    const headers = isEs
      ? ['#', 'Cuota', 'Capital', 'Interés', 'Saldo']
      : ['#', 'Payment', 'Principal', 'Interest', 'Balance']

    const summaryHeaders = isEs
      ? ['Parámetro', 'Valor']
      : ['Parameter', 'Value']

    const summaryRows = isEs
      ? [
          ['Monto del préstamo', simulation.amount],
          ['Plazo (meses)', simulation.termMonths],
          ['Tasa anual (%)', simulation.annualRate],
          ['Cuota mensual', simulation.result.monthlyPayment],
          ['Total intereses', simulation.result.totalInterest],
          ['Total a pagar', simulation.result.totalPayment],
        ]
      : [
          ['Loan Amount', simulation.amount],
          ['Term (months)', simulation.termMonths],
          ['Annual Rate (%)', simulation.annualRate],
          ['Monthly Payment', simulation.result.monthlyPayment],
          ['Total Interest', simulation.result.totalInterest],
          ['Total Payment', simulation.result.totalPayment],
        ]

    const scheduleRows = simulation.result.schedule.map(row => [
      row.period,
      row.payment,
      row.principal,
      row.interest,
      row.balance,
    ])

    const wsSummary = XLSX.utils.aoa_to_sheet([summaryHeaders, ...summaryRows])
    const wsSchedule = XLSX.utils.aoa_to_sheet([headers, ...scheduleRows])

    wsSummary['!cols'] = [{ wch: 24 }, { wch: 16 }]
    wsSchedule['!cols'] = [{ wch: 8 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 14 }]

    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, wsSummary, isEs ? 'Resumen' : 'Summary')
    XLSX.utils.book_append_sheet(wb, wsSchedule, isEs ? 'Amortización' : 'Amortization')

    const safeName = simulation.name.replace(/[^a-zA-Z0-9-_]/g, '_').slice(0, 40)
    const date = new Date().toISOString().slice(0, 10)
    XLSX.writeFile(wb, `${safeName}_${date}.xlsx`)
  }

  return { exportToExcel }
}
