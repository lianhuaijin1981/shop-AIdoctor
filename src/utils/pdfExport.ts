import type { ReportResult } from '../types'

export async function exportReportToPDF(result: ReportResult, elementId?: string): Promise<void> {
  const html2canvas = (await import('html2canvas')).default
  const { jsPDF } = await import('jspdf')

  if (elementId) {
    const element = document.getElementById(elementId)
    if (!element) throw new Error('未找到导出元素')

    const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#0f172a' })
    const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = canvas.width
    const imgHeight = canvas.height
    const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight)
    const scaledWidth = imgWidth * ratio
    const scaledHeight = imgHeight * ratio

    let position = 0
    let heightLeft = scaledHeight

    pdf.addImage(imgData, 'PNG', 0, position, scaledWidth, scaledHeight)
    heightLeft -= pageHeight

    while (heightLeft > 0) {
      position = heightLeft - scaledHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, scaledWidth, scaledHeight)
      heightLeft -= pageHeight
    }

    pdf.save(`${result.storeName || '诊断报告'}.pdf`)
  } else {
    const { generateReportPDF } = await import('../services/reportService')
    const blob = await generateReportPDF(result)
    const { downloadBlob } = await import('../services/reportService')
    downloadBlob(blob, `${result.storeName || '诊断报告'}.pdf`)
  }
}
