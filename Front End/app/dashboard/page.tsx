'use client'

import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Users, FileText, Zap } from 'lucide-react'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

const tokenUsageData = [
  { month: 'Jan', tokens: 4000 },
  { month: 'Feb', tokens: 3000 },
  { month: 'Mar', tokens: 2000 },
  { month: 'Apr', tokens: 2780 },
  { month: 'May', tokens: 1890 },
  { month: 'Jun', tokens: 2390 },
  { month: 'Jul', tokens: 3490 },
]

const queriesData = [
  { name: 'Semantic Search', value: 35 },
  { name: 'Chat', value: 25 },
  { name: 'Analytics', value: 20 },
  { name: 'Document Upload', value: 20 },
]

const queryTrendsData = [
  { day: 'Mon', queries: 240, success: 200 },
  { day: 'Tue', queries: 221, success: 180 },
  { day: 'Wed', queries: 229, success: 190 },
  { day: 'Thu', queries: 200, success: 160 },
  { day: 'Fri', queries: 290, success: 250 },
  { day: 'Sat', queries: 320, success: 290 },
  { day: 'Sun', queries: 180, success: 150 },
]

const storageData = [
  { category: 'Documents', value: 45 },
  { category: 'Images', value: 30 },
  { category: 'Videos', value: 15 },
  { category: 'Archives', value: 10 },
]

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#14b8a6']

const stats = [
  {
    title: 'Total Documents',
    value: '2,547',
    change: '+12.5%',
    icon: FileText,
    trend: 'up',
  },
  {
    title: 'Active Users',
    value: '248',
    change: '+4.2%',
    icon: Users,
    trend: 'up',
  },
  {
    title: 'API Queries',
    value: '45.2K',
    change: '+18.3%',
    icon: Zap,
    trend: 'up',
  },
  {
    title: 'Avg Token Usage',
    value: '2.3M',
    change: '-2.1%',
    icon: TrendingUp,
    trend: 'down',
  },
]

export default function DashboardPage() {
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
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here&apos;s your performance overview.</p>
          </div>
          <Button>Export Report</Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div key={stat.title} variants={fadeInUpVariants}>
              <Card className="overflow-hidden border border-border/50 bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className={`text-xs mt-1 ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change} from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Grid */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className="grid gap-6 grid-cols-1 lg:grid-cols-2"
      >
        {/* Token Usage Chart */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Token Usage Trend</CardTitle>
              <CardDescription>Monthly token consumption</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={tokenUsageData}>
                  <defs>
                    <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis stroke="#a1a1b3" dataKey="month" />
                  <YAxis stroke="#a1a1b3" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="tokens"
                    stroke="#6366f1"
                    fillOpacity={1}
                    fill="url(#colorTokens)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Queries by Type */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Queries by Type</CardTitle>
              <CardDescription>Distribution of query types</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={queriesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {queriesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Daily Query Trends */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur lg:col-span-2">
            <CardHeader>
              <CardTitle>Query Trends</CardTitle>
              <CardDescription>Weekly query performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={queryTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
                  <XAxis stroke="#a1a1b3" dataKey="day" />
                  <YAxis stroke="#a1a1b3" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e1e2e', border: '1px solid #2a2a3e' }}
                  />
                  <Legend />
                  <Bar dataKey="queries" fill="#6366f1" />
                  <Bar dataKey="success" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Storage Breakdown */}
        <motion.div variants={fadeInUpVariants}>
          <Card className="border border-border/50 bg-card/50 backdrop-blur lg:col-span-2">
            <CardHeader>
              <CardTitle>Storage Breakdown</CardTitle>
              <CardDescription>Total: 12.5 GB used</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {storageData.map((item, index) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{item.category}</span>
                      <span className="font-semibold">{item.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.value}%`,
                          backgroundColor: COLORS[index],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}
