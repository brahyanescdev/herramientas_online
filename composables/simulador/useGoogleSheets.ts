import type { Simulation } from '~/types'

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string
            scope: string
            callback: (r: { access_token?: string; error?: string }) => void
          }) => { requestAccessToken: () => void }
        }
      }
    }
  }
}

export function useGoogleSheets() {
  const config = useRuntimeConfig()
  const accessToken = ref<string | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  function loadGIS(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.google?.accounts) return resolve()
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.onload = () => resolve()
      script.onerror = () => reject(new Error('Failed to load Google Identity Services'))
      document.head.appendChild(script)
    })
  }

  function requestToken(): Promise<string> {
    return new Promise((resolve, reject) => {
      const clientId = config.public.googleClientId
      if (!clientId) {
        return reject(new Error('NUXT_PUBLIC_GOOGLE_CLIENT_ID is not configured'))
      }
      const client = window.google!.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'https://www.googleapis.com/auth/spreadsheets',
        callback: (response) => {
          if (response.error) return reject(new Error(response.error))
          if (response.access_token) {
            accessToken.value = response.access_token
            resolve(response.access_token)
          }
        },
      })
      client.requestAccessToken()
    })
  }

  async function getToken(): Promise<string> {
    if (accessToken.value) return accessToken.value
    await loadGIS()
    return requestToken()
  }

  async function exportToSheets(simulation: Simulation, locale: string): Promise<string> {
    if (!simulation.result) throw new Error('No simulation result to export')

    loading.value = true
    error.value = null

    try {
      const token = await getToken()
      const isEs = locale === 'es'

      const summaryTitle = isEs ? 'Resumen' : 'Summary'
      const scheduleTitle = isEs ? 'Amortización' : 'Amortization'

      const summaryHeaders = isEs ? ['Parámetro', 'Valor'] : ['Parameter', 'Value']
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

      const scheduleHeaders = isEs
        ? ['#', 'Cuota', 'Capital', 'Interés', 'Saldo']
        : ['#', 'Payment', 'Principal', 'Interest', 'Balance']

      function makeRow(values: (string | number | null)[]): object {
        return {
          values: values.map(v => ({
            userEnteredValue: typeof v === 'number' ? { numberValue: v } : { stringValue: String(v ?? '') },
          })),
        }
      }

      const body = {
        properties: { title: simulation.name },
        sheets: [
          {
            properties: { title: summaryTitle, index: 0 },
            data: [{
              startRow: 0,
              startColumn: 0,
              rowData: [makeRow(summaryHeaders), ...summaryRows.map(r => makeRow(r as (string | number | null)[]))],
            }],
          },
          {
            properties: { title: scheduleTitle, index: 1 },
            data: [{
              startRow: 0,
              startColumn: 0,
              rowData: [
                makeRow(scheduleHeaders),
                ...simulation.result.schedule.map(r =>
                  makeRow([r.period, r.payment, r.principal, r.interest, r.balance]),
                ),
              ],
            }],
          },
        ],
      }

      const res = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData?.error?.message ?? `HTTP ${res.status}`)
      }

      const data = await res.json()
      const url: string = data.spreadsheetUrl
      window.open(url, '_blank')
      return url
    }
    catch (e: unknown) {
      accessToken.value = null
      error.value = e instanceof Error ? e.message : 'Unknown error'
      throw e
    }
    finally {
      loading.value = false
    }
  }

  return { exportToSheets, loading, error }
}
