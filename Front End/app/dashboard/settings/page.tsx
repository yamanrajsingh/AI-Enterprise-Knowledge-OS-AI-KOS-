'use client'

import { motion } from 'framer-motion'
import {
  User,
  Bell,
  Lock,
  Palette,
  FileText,
  Key,
  Shield,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants } from '@/lib/utils/animations'

const settingsSections = [
  {
    icon: User,
    title: 'Profile Settings',
    description: 'Manage your account information and preferences',
    items: ['Name', 'Email', 'Avatar', 'Bio'],
  },
  {
    icon: Bell,
    title: 'Notifications',
    description: 'Control how you receive notifications',
    items: ['Email Alerts', 'Push Notifications', 'Chat Mentions', 'Report Digest'],
  },
  {
    icon: Lock,
    title: 'Privacy & Security',
    description: 'Control your privacy settings and security options',
    items: ['Two-Factor Auth', 'Session Management', 'API Keys', 'Login History'],
  },
  {
    icon: Palette,
    title: 'Appearance',
    description: 'Customize your workspace appearance',
    items: ['Dark Mode', 'Color Theme', 'Sidebar Width', 'Font Size'],
  },
]

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 p-6">
      {/* Header */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        animate="animate"
      >
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </motion.div>

      {/* Settings Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        initial="initial"
        animate="animate"
        variants={{
          animate: {
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {settingsSections.map((section) => {
          const Icon = section.icon
          return (
            <motion.div
              key={section.title}
              variants={fadeInUpVariants}
            >
              <Card className="border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary transition-colors group cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{section.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{section.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {section.items.map((item) => (
                        <span
                          key={item}
                          className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </Button>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Advanced Settings */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">Advanced Settings</h2>
        <Card className="border border-border/50 bg-card/50 backdrop-blur p-6">
          <div className="space-y-4">
            {[
              {
                title: 'API Keys',
                description: 'Manage your API keys for integrations',
                icon: Key,
              },
              {
                title: 'Data & Privacy',
                description: 'Download or delete your data',
                icon: FileText,
              },
              {
                title: 'Security',
                description: 'Advanced security options and audit logs',
                icon: Shield,
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-muted transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Configure
                  </Button>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>

      {/* Account Actions */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">Account</h2>
        <Card className="border border-border/50 bg-card/50 backdrop-blur p-6">
          <div className="space-y-4">
            <Button variant="outline" className="w-full">
              Download Account Data
            </Button>
            <Button variant="outline" className="w-full">
              Deactivate Account
            </Button>
            <Button variant="destructive" className="w-full">
              Delete Account Permanently
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
