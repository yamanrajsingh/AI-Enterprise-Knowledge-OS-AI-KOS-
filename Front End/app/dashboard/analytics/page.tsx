'use client'

import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Download, TrendingUp } from 'lucide-react'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

const usageData = [
  { date: 'Jan 1', searches: 120, chats: 80, uploads: 40, api: 200 },
  { date: 'Jan 8', searches: 240, chats: 140, uploads: 60, api: 300 },
  { date: 'Jan 15', searches: 180, chats: 110, uploads: 50, api: 280 },
  { date: 'Jan 22', searches: 320, chats: 210, uploads: 100, api: 420 },
  { date: 'Jan 29', searches: 280, chats: 190, uploads: 80, api: 380 },
  { date: 'Feb 5', searches: 450, chats: 280, uploads: 150, api: 550 },
]

const userActivityData = [
  { hour: '00:00', active: 12, inactive: 88 },
  { hour: '04:00', active: 8, inactive: 92 },
  { hour: '08:00', active: 45, inactive: 55 },
  { hour: '12:00', active: 120, inactive: 80 },
  { hour: '16:00', active: 95, inactive: 105 },
  { hour: '20:00', active: 65, inactive: 135 },
]

const costData = [
  { month: 'January', tokens: 1200000, apiCalls: 8500, storage: 450, total: 12000 },
  { month: 'February', tokens: 1450000, apiCalls: 9800, storage: 520, total: 13500 },
  { month: 'March', tokens: 1680000, apiCalls: 11200, storage: 610, total: 15200 },
  { month: 'April', tokens: 1920000, apiCalls: 12800, storage: 720, total: 17100 },
]

const performanceMetrics = [
  { name: 'Search Latency', value: '245ms', trend: -15, unit: 'ms' },
  { name: 'Chat Response Time', value: '1.2s', trend: -8, unit: 's' },
  { name: 'API Success Rate', value: '99.8%', trend: 2, unit: '%' },
  { name: 'System Uptime', value: '99.95%', trend: 0.05, unit: '%' },
]

export default function AnalyticsPage() {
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
            <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">System performance and usage insights</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" size="sm">
              <Calendar className="h-4 w-4" />
              Last 30 days
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {performanceMetrics.map((metric) => (
          <motion.div key={metric.name} variants={fadeInUpVariants}>
            <Card className="border border-border/50 bg-card/50 backdrop-blur">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{metric.value}</div>
                <p className={`text-xs mt-1 ${metric.trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {metric.trend >= 0 ? '+' : ''}{metric.trend}% from last period
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Feature Usage Over Time */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Feature Usage Over Time</CardTitle>
              <CardDescription>Usage patterns by feature type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis stroke="#a1a1b3" dataKey="date" />
                  <YAxis stroke="#a1a1b3" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }} />
                  <Legend />
                  <Area type="monotone" dataKey="searches" stackId="1" fill="#6366f1" stroke="#6366f1" />
                  <Area type="monotone" dataKey="chats" stackId="1" fill="#8b5cf6" stroke="#8b5cf6" />
                  <Area type="monotone" dataKey="uploads" stackId="1" fill="#06b6d4" stroke="#06b6d4" />
                  <Line type="monotone" dataKey="api" stroke="#14b8a6" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* User Activity Distribution */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>User Activity Distribution</CardTitle>
              <CardDescription>Active users by time of day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis stroke="#a1a1b3" dataKey="hour" />
                  <YAxis stroke="#a1a1b3" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }} />
                  <Legend />
                  <Bar dataKey="active" fill="#6366f1" name="Active" />
                  <Bar dataKey="inactive" fill="#2a2a3e" name="Inactive" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Cost Analysis */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Cost Analysis</CardTitle>
              <CardDescription>Monthly spending breakdown by service</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={costData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis stroke="#a1a1b3" dataKey="month" />
                  <YAxis stroke="#a1a1b3" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }} />
                  <Legend />
                  <Line type="monotone" dataKey="tokens" stroke="#6366f1" strokeWidth={2} name="Tokens ($)" />
                  <Line type="monotone" dataKey="apiCalls" stroke="#8b5cf6" strokeWidth={2} name="API Calls ($)" />
                  <Line type="monotone" dataKey="storage" stroke="#06b6d4" strokeWidth={2} name="Storage ($)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Query Performance */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Query Performance</CardTitle>
              <CardDescription>Performance distribution across query types</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis dataKey="x" stroke="#a1a1b3" name="Query Complexity" />
                  <YAxis stroke="#a1a1b3" dataKey="y" name="Response Time (ms)" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }} />
                  <Scatter name="Queries" data={[
                    { x: 100, y: 200 },
                    { x: 120, y: 260 },
                    { x: 170, y: 300 },
                    { x: 140, y: 250 },
                    { x: 150, y: 210 },
                    { x: 110, y: 180 },
                  ]} fill="#6366f1" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Detailed Metrics Table */}
      <motion.div variants={fadeInUpVariants}>
        <Card className="border border-border/50 bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle>Monthly Summary</CardTitle>
            <CardDescription>Detailed metrics for each month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-foreground">Month</th>
                    <th className="px-4 py-2 text-right font-semibold text-foreground">Tokens Used</th>
                    <th className="px-4 py-2 text-right font-semibold text-foreground">API Calls</th>
                    <th className="px-4 py-2 text-right font-semibold text-foreground">Storage (GB)</th>
                    <th className="px-4 py-2 text-right font-semibold text-foreground">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {costData.map((row) => (
                    <tr key={row.month} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 text-foreground font-medium">{row.month}</td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        {(row.tokens / 1000000).toFixed(2)}M
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        {row.apiCalls.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">{row.storage}</td>
                      <td className="px-4 py-3 text-right font-semibold text-foreground">
                        ${row.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
