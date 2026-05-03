import type { ReportResult } from '../types'
import { mockReportResult } from './mockData'

export async function generateReportPDF(_result: ReportResult): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })

  doc.setFontSize(20)
  doc.text('AI店铺智能诊断报告', 40, 60)

  doc.setFontSize(12)
  doc.setTextColor(100, 100, 100)
  doc.text(`门店：${_result.storeName || '阳光便利店'}`, 40, 90)
  doc.text(`生成时间：${new Date().toLocaleString('zh-CN')}`, 40, 110)

  doc.setTextColor(0, 0, 0)
  doc.setFontSize(14)
  doc.text(`综合评分：${_result.overallScore || 75} 分`, 40, 150)

  doc.setFontSize(11)
  let y = 190
  _result.sections?.forEach((section) => {
    if (y > 700) {
      doc.addPage()
      y = 60
    }
    doc.setFontSize(13)
    doc.text(`${section.title} - ${section.score}分`, 40, y)
    y += 20
    doc.setFontSize(10)
    doc.setTextColor(60, 60, 60)
    const lines = doc.splitTextToSize(section.summary, 500)
    doc.text(lines, 40, y)
    y += lines.length * 14 + 10
    doc.setTextColor(0, 0, 0)
  })

  doc.setFontSize(10)
  doc.setTextColor(120, 120, 120)
  doc.text('本报告由 AI店铺智能诊断系统 生成，仅供参考。', 40, y + 20)

  return doc.output('blob')
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  URL.revokeObjectURL(url)
  document.body.removeChild(a)
}

export async function mockGenerateReport(): Promise<ReportResult> {
  await new Promise((r) => setTimeout(r, 1500))
  return { ...mockReportResult }
}
