/**
 * Export utilities for generating reports and data exports
 */

export interface ExportOptions {
  filename: string
  data: any
}

/**
 * Export data as JSON file
 */
export function exportAsJSON(data: any, filename: string = 'export.json') {
  const jsonString = JSON.stringify(data, null, 2)
  const blob = new Blob([jsonString], { type: 'application/json' })
  downloadFile(blob, filename)
}

/**
 * Export data as CSV file
 */
export function exportAsCSV(
  data: Record<string, any>[],
  filename: string = 'export.csv'
) {
  if (!data || data.length === 0) {
    console.warn('No data to export')
    return
  }

  // Get headers from first object
  const headers = Object.keys(data[0])

  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          // Escape quotes and wrap in quotes if contains comma
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value
        })
        .join(',')
    ),
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv' })
  downloadFile(blob, filename)
}

/**
 * Download a file
 */
export function downloadFile(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Generate a simple PDF report (requires additional library)
 */
export function generatePDFReport(
  title: string,
  content: string,
  filename: string = 'report.pdf'
) {
  // This would require a PDF library like jsPDF
  // For now, we'll export as text that can be printed to PDF
  const text = `
${title}
${'='.repeat(title.length)}

${content}

Generated: ${new Date().toLocaleString()}
  `.trim()

  const blob = new Blob([text], { type: 'text/plain' })
  downloadFile(blob, filename.replace('.pdf', '.txt'))
}

/**
 * Generate analytics report
 */
export function generateAnalyticsReport(analytics: any) {
  const report = {
    generatedAt: new Date().toISOString(),
    analytics: analytics,
  }
  return report
}

/**
 * Generate data summary
 */
export function generateDataSummary(data: any[]) {
  return {
    totalItems: data.length,
    exportDate: new Date().toISOString(),
    summary: {
      itemCount: data.length,
      dataTypes: [...new Set(data.map((item) => typeof item))],
    },
  }
}
