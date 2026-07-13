'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileJson,
  FileText,
  Download,
  Calendar,
  Filter,
  BarChart3,
  Loader2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useNotifications } from '@/lib/hooks/use-notifications'
import { exportAsJSON, exportAsCSV } from '@/lib/utils/export'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface ExportOption {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  formats: ('json' | 'csv')[]
  data: any
}

export default function ExportPage() {
  const { success, loading, error } = useNotifications()
  const [selectedFormat, setSelectedFormat] = useState<'json' | 'csv'>('json')
  const [isExporting, setIsExporting] = useState(false)

  const exportOptions: ExportOption[] = [
    {
      id: 'analytics',
      name: 'Analytics Report',
      description: 'Export all analytics data and metrics',
      icon: <BarChart3 className="h-6 w-6" />,
      formats: ['json', 'csv'],
      data: {
        period: 'Last 30 days',
        totalQueries: 1250,
        averageLatency: 245,
        successRate: 98.5,
        topQueries: ['financial analysis', 'market trends', 'competitor research'],
      },
    },
    {
      id: 'documents',
      name: 'Documents List',
      description: 'Export all documents with metadata',
      icon: <FileText className="h-6 w-6" />,
      formats: ['json', 'csv'],
      data: [
        {
          name: 'Q3 Financial Report',
          size: '2.4 MB',
          uploadedAt: '2024-01-15',
          owner: 'Sarah Chen',
        },
        {
          name: 'Product Roadmap',
          size: '1.2 MB',
          uploadedAt: '2024-01-14',
          owner: 'Alex Johnson',
        },
      ],
    },
    {
      id: 'conversations',
      name: 'Chat Conversations',
      description: 'Export chat history and conversations',
      icon: <FileJson className="h-6 w-6" />,
      formats: ['json'],
      data: {
        totalConversations: 342,
        totalMessages: 5234,
        averageConversationLength: 15,
        dateRange: '2024-01-01 to 2024-01-30',
      },
    },
  ]

  const handleExport = async (option: ExportOption, format: 'json' | 'csv') => {
    setIsExporting(true)
    const timestamp = new Date().toISOString().split('T')[0]
    const filename = `${option.id}-export-${timestamp}.${format}`

    try {
      if (format === 'json') {
        exportAsJSON(option.data, filename)
      } else if (format === 'csv' && Array.isArray(option.data)) {
        exportAsCSV(option.data, filename)
      } else if (format === 'csv') {
        // For non-array JSON, convert to array format
        exportAsCSV([option.data], filename)
      }

      success(`Exported ${option.name} as ${format.toUpperCase()}`)
    } catch (err) {
      error('Export failed', 'Please try again')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-3xl font-bold text-foreground">Data Export & Reporting</h1>
        <p className="text-muted-foreground mt-2">
          Export your data in JSON or CSV format for analysis and reporting
        </p>
      </motion.div>

      {/* Export options */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid gap-6"
      >
        {exportOptions.map((option, idx) => (
          <motion.div key={option.id} variants={fadeInUpVariants}>
            <Card className="p-6 border border-border bg-card hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {option.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{option.name}</h3>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                  </div>
                </div>

                {/* Export buttons */}
                <div className="flex flex-col gap-2">
                  {option.formats.includes('json') && (
                    <Button
                      onClick={() => handleExport(option, 'json')}
                      disabled={isExporting}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      {isExporting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      JSON
                    </Button>
                  )}
                  {option.formats.includes('csv') && (
                    <Button
                      onClick={() => handleExport(option, 'csv')}
                      disabled={isExporting}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      {isExporting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      CSV
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Export history */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <h2 className="text-xl font-bold text-foreground mb-4">Recent Exports</h2>
        <Card className="p-6 border border-border bg-card">
          <div className="space-y-4">
            {[
              { name: 'analytics-export-2024-01-15.json', date: '2024-01-15 14:32' },
              { name: 'documents-export-2024-01-14.csv', date: '2024-01-14 09:15' },
              { name: 'conversations-export-2024-01-13.json', date: '2024-01-13 16:45' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUpVariants}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
