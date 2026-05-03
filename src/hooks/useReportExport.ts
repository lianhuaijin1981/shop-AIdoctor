import { useState, useCallback } from 'react'
import type { ReportResult } from '../types'
import { generateReportPDF, downloadBlob } from '../services/reportService'

interface ReportExportHook {
  exporting: boolean
  error: string | null
  exportPDF: (result: ReportResult, filename?: string) => Promise<void>
}

export function useReportExport(): ReportExportHook {
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const exportPDF = useCallback(async (result: ReportResult, filename = '诊断报告.pdf') => {
    setExporting(true)
    setError(null)
    try {
      const blob = await generateReportPDF(result)
      downloadBlob(blob, filename)
    } catch (err) {
      setError(err instanceof Error ? err.message : '导出失败')
    } finally {
      setExporting(false)
    }
  }, [])

  return { exporting, error, exportPDF }
}
