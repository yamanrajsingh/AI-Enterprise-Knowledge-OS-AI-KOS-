'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store/app-store'
import { Sidebar } from '@/components/layout/sidebar'
import { Navbar } from '@/components/layout/navbar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { sidebarOpen, setSidebarOpen, theme, setTheme, user, setUser } = useAppStore()
  const [mounted, setMounted] = useState(false)

  // Initialize app with demo user
  useEffect(() => {
    setMounted(true)
    if (!user) {
      setUser({
        id: '1',
        name: 'Sarah Chen',
        email: 'sarah@example.com',
        role: 'admin',
        avatar: undefined,
      })
    }

    // Apply theme
    const htmlElement = document.documentElement
    if (theme === 'dark') {
      htmlElement.classList.add('dark')
      htmlElement.classList.remove('light')
    } else {
      htmlElement.classList.add('light')
      htmlElement.classList.remove('dark')
    }
  }, [theme, user, setUser, setTheme])

  if (!mounted) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
