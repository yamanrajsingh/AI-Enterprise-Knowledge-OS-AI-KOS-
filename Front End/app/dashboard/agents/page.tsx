'use client'

import { motion } from 'framer-motion'
import {
  Briefcase,
  DollarSign,
  Gavel,
  TrendingUp,
  Users,
  Radio,
  Zap,
  Settings,
  MessageSquare,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface Agent {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  status: 'active' | 'inactive' | 'busy'
  capabilities: string[]
  recentTasks: number
  successRate: number
}

const agents: Agent[] = [
  {
    id: '1',
    name: 'HR Assistant',
    description: 'Handles employee queries and HR processes',
    icon: Users,
    status: 'active',
    capabilities: ['Document Analysis', 'Policy Search', 'Employee Records'],
    recentTasks: 24,
    successRate: 98,
  },
  {
    id: '2',
    name: 'Financial Analyst',
    description: 'Analyzes financial data and generates reports',
    icon: DollarSign,
    status: 'active',
    capabilities: ['Data Analysis', 'Report Generation', 'Forecasting'],
    recentTasks: 18,
    successRate: 96,
  },
  {
    id: '3',
    name: 'Legal Advisor',
    description: 'Provides legal guidance and document review',
    icon: Gavel,
    status: 'busy',
    capabilities: ['Contract Review', 'Compliance Check', 'Risk Analysis'],
    recentTasks: 12,
    successRate: 94,
  },
  {
    id: '4',
    name: 'Sales Manager',
    description: 'Manages sales pipeline and client interactions',
    icon: TrendingUp,
    status: 'active',
    capabilities: ['Lead Scoring', 'Deal Analysis', 'CRM Integration'],
    recentTasks: 32,
    successRate: 92,
  },
  {
    id: '5',
    name: 'Developer',
    description: 'Assists with code review and technical issues',
    icon: Radio,
    status: 'active',
    capabilities: ['Code Review', 'Bug Analysis', 'Documentation'],
    recentTasks: 45,
    successRate: 95,
  },
  {
    id: '6',
    name: 'Operations',
    description: 'Optimizes operations and process automation',
    icon: Zap,
    status: 'inactive',
    capabilities: ['Process Automation', 'Efficiency Analysis', 'Cost Optimization'],
    recentTasks: 8,
    successRate: 97,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-500'
    case 'busy':
      return 'bg-yellow-500'
    case 'inactive':
      return 'bg-gray-500'
    default:
      return 'bg-gray-500'
  }
}

export default function AgentsPage() {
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
            <h1 className="text-3xl font-bold text-foreground">AI Agents</h1>
            <p className="text-muted-foreground">Deploy and manage specialized AI agents for different tasks</p>
          </div>
          <Button className="gap-2">
            <Zap className="h-4 w-4" />
            Create New Agent
          </Button>
        </div>
      </motion.div>

      {/* Agents Grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {agents.map((agent) => {
          const Icon = agent.icon
          return (
            <motion.div key={agent.id} variants={fadeInUpVariants}>
              <Card className="border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary transition-colors group cursor-pointer">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`} />
                    <span className="text-xs font-medium text-muted-foreground capitalize">
                      {agent.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-foreground mb-1">{agent.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

                {/* Capabilities */}
                <div className="space-y-3 mb-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Capabilities</p>
                  <div className="flex flex-wrap gap-1">
                    {agent.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-border mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Recent Tasks</p>
                    <p className="text-lg font-semibold text-foreground">{agent.recentTasks}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Success Rate</p>
                    <p className="text-lg font-semibold text-green-500">{agent.successRate}%</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <MessageSquare className="h-3 w-3" />
                    Chat
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Agent Performance Section */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <Card className="border border-border/50 bg-card/50 backdrop-blur p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Agent Performance</h3>
          <div className="space-y-4">
            {agents.map((agent) => (
              <div key={agent.id} className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{agent.name}</span>
                <div className="flex items-center gap-4 flex-1 ml-4">
                  <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${agent.successRate}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-foreground w-12 text-right">
                    {agent.successRate}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
