'use client'

import { motion } from 'framer-motion'
import {
  Plus,
  Play,
  Pause,
  Trash2,
  Edit2,
  Settings,
  CheckCircle,
  AlertCircle,
  Clock,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface Workflow {
  id: string
  name: string
  description: string
  status: 'active' | 'paused' | 'error'
  lastRun: string
  executions: number
  successRate: number
}

const workflows: Workflow[] = [
  {
    id: '1',
    name: 'Daily Report Generation',
    description: 'Automatically generates daily reports from latest documents',
    status: 'active',
    lastRun: '2 hours ago',
    executions: 156,
    successRate: 98,
  },
  {
    id: '2',
    name: 'Document Classification',
    description: 'Classifies incoming documents and routes to appropriate teams',
    status: 'active',
    lastRun: '1 hour ago',
    executions: 432,
    successRate: 95,
  },
  {
    id: '3',
    name: 'Sentiment Analysis',
    description: 'Analyzes customer feedback and generates insights',
    status: 'paused',
    lastRun: '5 days ago',
    executions: 89,
    successRate: 92,
  },
  {
    id: '4',
    name: 'Data Extraction Pipeline',
    description: 'Extracts structured data from unstructured documents',
    status: 'active',
    lastRun: '30 minutes ago',
    executions: 267,
    successRate: 94,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'text-green-500'
    case 'paused':
      return 'text-yellow-500'
    case 'error':
      return 'text-red-500'
    default:
      return 'text-gray-500'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active':
      return <CheckCircle className="h-4 w-4" />
    case 'paused':
      return <Clock className="h-4 w-4" />
    case 'error':
      return <AlertCircle className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export default function WorkflowsPage() {
  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        animate="animate"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Workflows</h1>
            <p className="text-muted-foreground">Create and manage automated AI workflows</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Workflow
          </Button>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Active Workflows', value: 3 },
          { label: 'Total Executions', value: '944' },
          { label: 'Avg Success Rate', value: '94.8%' },
          { label: 'Errors Today', value: 2 },
        ].map((stat) => (
          <motion.div key={stat.label} variants={fadeInUpVariants}>
            <Card className="border border-border/50 bg-card/50 backdrop-blur p-4">
              <p className="text-xs font-medium text-muted-foreground uppercase">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Workflows List */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        {workflows.map((workflow) => (
          <motion.div key={workflow.id} variants={fadeInUpVariants}>
            <Card className="border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary transition-colors group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-foreground text-lg">{workflow.name}</h3>
                    <div className={`flex items-center gap-1 ${getStatusColor(workflow.status)}`}>
                      {getStatusIcon(workflow.status)}
                      <span className="text-xs font-medium capitalize">{workflow.status}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{workflow.description}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    title={workflow.status === 'active' ? 'Pause' : 'Play'}
                  >
                    {workflow.status === 'active' ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button variant="ghost" size="icon" title="Edit">
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" title="Settings">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" title="Delete" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Last Run</p>
                  <p className="font-medium text-foreground">{workflow.lastRun}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Executions</p>
                  <p className="font-medium text-foreground">{workflow.executions}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{workflow.successRate}%</p>
                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${workflow.successRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Workflow Templates */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">Workflow Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Document Processing', description: 'Extract and process documents automatically' },
            { name: 'Email to Database', description: 'Convert incoming emails to database records' },
            { name: 'Data Validation', description: 'Validate and clean incoming data' },
          ].map((template) => (
            <Card
              key={template.name}
              className="border border-border/50 bg-card/50 backdrop-blur p-4 hover:border-primary transition-colors cursor-pointer group"
            >
              <h3 className="font-semibold text-foreground mb-1">{template.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
              <Button
                variant="outline"
                size="sm"
                className="w-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Use Template
              </Button>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
