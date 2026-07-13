'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  ArrowRight, 
  Brain,
  FileText,
  BarChart3,
  Workflow,
  Zap,
  Shield,
  Users,
  MessageSquare,
} from 'lucide-react'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Search',
    description: 'Semantic search across all your documents with intelligent understanding',
  },
  {
    icon: MessageSquare,
    title: 'Advanced Chat',
    description: 'ChatGPT-like interface with streaming responses and document context',
  },
  {
    icon: FileText,
    title: 'Document Management',
    description: 'Organize, search, and analyze documents with built-in OCR and extraction',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time insights and analytics on your organization&apos;s knowledge',
  },
  {
    icon: Workflow,
    title: 'Workflow Builder',
    description: 'Create automated AI workflows and multi-agent systems visually',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Role-based access, SSO, audit logs, and encryption at rest',
  },
]

const testimonials = [
  {
    quote: 'AI-KOS has transformed how our team manages and discovers information. It\'s like having a personal AI assistant for our knowledge base.',
    author: 'Jessica Chen',
    role: 'CTO',
    company: 'TechFlow',
  },
  {
    quote: 'The speed and accuracy of the semantic search is incredible. We\'ve saved hundreds of hours in document research.',
    author: 'Michael Ross',
    role: 'Head of Operations',
    company: 'DataViz Inc',
  },
  {
    quote: 'Finally, a knowledge management system that actually understands context. Our productivity has increased significantly.',
    author: 'Sarah Williams',
    role: 'Knowledge Manager',
    company: 'Innovate Labs',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <span className="text-sm font-bold text-white">K</span>
            </div>
            <span className="font-semibold text-foreground">AI-KOS</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Docs
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Sign in
              </Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden px-6 py-20 sm:py-32"
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            variants={fadeInUpVariants}
            className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight"
          >
            Enterprise AI Knowledge{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Operating System
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUpVariants}
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Transform your organizational knowledge with AI-powered search, intelligent chat,
            document management, and automated workflows. Build the AI backbone your enterprise deserves.
          </motion.p>

          <motion.div
            variants={fadeInUpVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </motion.div>

          {/* Demo image placeholder */}
          <motion.div
            variants={fadeInUpVariants}
            className="rounded-lg border border-border/50 bg-card/50 backdrop-blur p-2 overflow-hidden"
          >
            <div className="rounded bg-muted h-96 flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-muted-foreground text-sm">Dashboard Preview</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-20 sm:py-32"
        variants={staggerContainerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to build a world-class knowledge management system
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUpVariants}
                className="rounded-lg border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary/50 transition-colors"
              >
                <Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-20 sm:py-32"
        variants={staggerContainerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by Enterprise Teams
          </h2>
          <p className="text-muted-foreground text-lg">
            See how leading companies are using AI-KOS
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.author}
              variants={fadeInUpVariants}
              className="rounded-lg border border-border/50 bg-card/50 backdrop-blur p-6"
            >
              <p className="text-muted-foreground mb-4 italic">&quot;{testimonial.quote}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20" />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role} at {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-20 sm:py-32"
        variants={staggerContainerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <motion.div
          variants={fadeInUpVariants}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Simple Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Start free, scale as you grow
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Starter', price: 'Free', features: ['Up to 100 documents', 'Basic search', 'Community support'] },
            { name: 'Professional', price: '$99/mo', featured: true, features: ['Unlimited documents', 'Advanced AI', 'Priority support', 'Custom workflows'] },
            { name: 'Enterprise', price: 'Custom', features: ['Dedicated instance', 'SSO & audit logs', 'Custom integrations', '24/7 support'] },
          ].map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUpVariants}
              className={`rounded-lg border p-8 ${
                plan.featured
                  ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                  : 'border-border/50 bg-card/50 backdrop-blur'
              }`}
            >
              {plan.featured && (
                <div className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="font-semibold text-foreground text-lg mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold text-foreground mb-6">{plan.price}</p>
              <Button className="w-full mb-6" variant={plan.featured ? 'default' : 'outline'}>
                Get Started
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Zap className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="max-w-4xl mx-auto px-6 py-20 sm:py-32 text-center"
        variants={fadeInUpVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
          Ready to transform your organization?
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          Join leading enterprises in building their AI knowledge backbone
        </p>
        <Link href="/dashboard">
          <Button size="lg" className="gap-2">
            Start Free Trial Today
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="border-t border-border/50 bg-card/50 backdrop-blur mt-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Developers</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-8 flex items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2024 AI-KOS. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
