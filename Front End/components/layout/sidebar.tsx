'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronDown,
  Home,
  MessageSquare,
  FileText,
  Search,
  Zap,
  Workflow,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Download,
} from 'lucide-react'
import { useAppStore } from '@/lib/store/app-store'
import { Button } from '@/components/ui/button'
import { slideInLeftVariants } from '@/lib/utils/animations'

const navigationItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Chat', href: '/dashboard/chat', icon: MessageSquare },
  { label: 'Documents', href: '/dashboard/documents', icon: FileText },
  { label: 'Search', href: '/dashboard/search', icon: Search },
  { label: 'Agents', href: '/dashboard/agents', icon: Zap },
  { label: 'Workflows', href: '/dashboard/workflows', icon: Workflow },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Export', href: '/dashboard/export', icon: Download },
]

const secondaryItems = [
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
  { label: 'Sign Out', action: 'logout', icon: LogOut },
]

interface SidebarProps {
  open?: boolean
  onClose?: () => void
}

export function Sidebar({ open = true, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { logout } = useAppStore()
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({})

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  const handleLogout = () => {
    logout()
  }

  const handleItemClick = (item: typeof navigationItems[0]) => {
    if (onClose) onClose()
  }

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: open ? 0 : -300 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-sidebar overflow-y-auto lg:static lg:z-0 lg:h-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sidebar-border p-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <span className="text-sm font-bold text-white">K</span>
            </div>
            <span className="hidden font-semibold text-sidebar-foreground sm:inline">
              AI-KOS
            </span>
          </Link>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="space-y-2 p-4">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleItemClick(item)}
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="active-nav-item"
                    className="absolute inset-0 rounded-lg bg-sidebar-primary"
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Divider */}
        <div className="mx-4 border-t border-sidebar-border" />

        {/* Secondary Navigation */}
        <nav className="space-y-2 p-4">
          {secondaryItems.map((item) => {
            const Icon = item.icon
            const active = item.href ? isActive(item.href) : false

            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.action === 'logout') {
                    handleLogout()
                  } else if (item.href) {
                    window.location.href = item.href
                  }
                }}
                className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </motion.aside>
    </>
  )
}
