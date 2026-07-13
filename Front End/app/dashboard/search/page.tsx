'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Filter,
  ChevronDown,
  Zap,
  Calendar,
  FileText,
  MessageSquare,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface SearchResult {
  id: string
  title: string
  snippet: string
  type: 'document' | 'conversation' | 'user' | 'knowledge'
  relevance: number
  date: string
  source: string
}

const mockResults: SearchResult[] = [
  {
    id: '1',
    title: 'Q3 Financial Report - Executive Summary',
    snippet: 'The Q3 financial results show a 12% increase in revenue compared to Q2. Key metrics include...',
    type: 'document',
    relevance: 0.98,
    date: '2 days ago',
    source: 'Financial Reports/2024',
  },
  {
    id: '2',
    title: 'Q3 Performance Discussion',
    snippet: 'Team discussed the strong financial performance and key growth drivers in the market...',
    type: 'conversation',
    relevance: 0.92,
    date: '1 day ago',
    source: 'Chat History',
  },
  {
    id: '3',
    title: 'AI-Powered Financial Analysis',
    snippet: 'Comprehensive guide on using AI for financial forecasting and analysis in enterprise settings...',
    type: 'knowledge',
    relevance: 0.88,
    date: '1 week ago',
    source: 'Knowledge Base',
  },
  {
    id: '4',
    title: 'Sarah Chen - CFO',
    snippet: 'Chief Financial Officer with 15 years of experience in corporate finance and strategic planning...',
    type: 'user',
    relevance: 0.85,
    date: 'N/A',
    source: 'Organization',
  },
  {
    id: '5',
    title: 'Market Analysis Report',
    snippet: 'Analysis of Q3 market trends, competitive landscape, and revenue opportunities...',
    type: 'document',
    relevance: 0.82,
    date: '3 days ago',
    source: 'Analytics/Reports',
  },
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'document':
      return <FileText className="h-4 w-4 text-blue-500" />
    case 'conversation':
      return <MessageSquare className="h-4 w-4 text-purple-500" />
    case 'user':
      return <Users className="h-4 w-4 text-green-500" />
    case 'knowledge':
      return <Zap className="h-4 w-4 text-yellow-500" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      setResults(mockResults)
      setHasSearched(true)
    } else {
      setResults([])
      setHasSearched(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto space-y-8 p-6">
        {/* Header */}
        <motion.div
          variants={fadeInUpVariants}
          initial="initial"
          animate="animate"
          className="text-center pt-12"
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Enterprise Search
          </h1>
          <p className="text-muted-foreground">
            Search across documents, conversations, knowledge base, and team members
          </p>
        </motion.div>

        {/* Search Input */}
        <motion.div
          variants={fadeInUpVariants}
          initial="initial"
          animate="animate"
          className="space-y-4"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents, conversations, and more..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-lg border border-border bg-secondary px-4 py-4 pl-12 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-lg"
              autoFocus
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            {['All Results', 'Documents', 'Conversations', 'People', 'Knowledge'].map(
              (filter) => (
                <Button
                  key={filter}
                  variant={filter === 'All Results' ? 'default' : 'outline'}
                  size="sm"
                  className="gap-2"
                >
                  <Filter className="h-3 w-3" />
                  {filter}
                </Button>
              )
            )}
          </div>
        </motion.div>

        {/* Results or Empty State */}
        {!hasSearched ? (
          <motion.div
            variants={fadeInUpVariants}
            initial="initial"
            animate="animate"
            className="text-center py-12"
          >
            <Zap className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-30" />
            <h3 className="font-semibold text-foreground mb-2 text-lg">
              Try searching for something
            </h3>
            <p className="text-muted-foreground mb-8">
              Enter keywords to find documents, conversations, and knowledge base articles
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Financial reports',
                'Product roadmap',
                'Market analysis',
                'API documentation',
              ].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  onClick={() => handleSearch(suggestion)}
                  className="justify-start text-left"
                >
                  <Search className="h-3 w-3 mr-2" />
                  {suggestion}
                </Button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={staggerContainerVariants}
            initial="initial"
            animate="animate"
            className="space-y-4"
          >
            {/* Results header */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Found {results.length} results for "{searchQuery}"
              </p>
              <Button variant="ghost" size="sm" className="gap-2">
                <Filter className="h-3 w-3" />
                Sort by relevance
                <ChevronDown className="h-3 w-3" />
              </Button>
            </div>

            {/* Results list */}
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                variants={fadeInUpVariants}
              >
                <Card className="border border-border/50 bg-card/50 backdrop-blur p-6 hover:border-primary transition-colors group cursor-pointer">
                  <div className="flex gap-4">
                    {/* Type icon */}
                    <div className="p-2 bg-muted rounded-lg h-fit group-hover:bg-primary/10 transition-colors">
                      {getTypeIcon(result.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {result.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded whitespace-nowrap">
                            {Math.round(result.relevance * 100)}% Match
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {result.snippet}
                      </p>

                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {result.date}
                        </span>
                        <span>{result.source}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* AI-Generated Answer (if applicable) */}
            {results.length > 0 && (
              <motion.div
                variants={fadeInUpVariants}
              >
                <Card className="border border-primary/50 bg-primary/5 backdrop-blur p-6">
                  <div className="flex gap-4">
                    <div className="p-2 bg-primary rounded-lg h-fit">
                      <Zap className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">
                        AI-Generated Answer
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Based on your search, here's a synthesized answer from your knowledge base:
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">
                        The search results indicate strong Q3 financial performance with revenue
                        growth of 12% quarter-over-quarter. Key drivers include market expansion,
                        improved operational efficiency, and new product launches. This aligns with
                        strategic goals outlined in the product roadmap.
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
