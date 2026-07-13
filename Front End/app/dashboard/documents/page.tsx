'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Upload,
  FileText,
  Image,
  FileType,
  MoreVertical,
  Download,
  Share2,
  Trash2,
  Eye,
  Grid3X3,
  List,
  Search,
  Filter,
  Calendar,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface Document {
  id: string
  name: string
  type: 'pdf' | 'image' | 'text' | 'doc'
  size: string
  uploadedAt: string
  owner: string
  tags: string[]
}

const documents: Document[] = [
  {
    id: '1',
    name: 'Q3 Financial Report',
    type: 'pdf',
    size: '2.4 MB',
    uploadedAt: '2 days ago',
    owner: 'Sarah Chen',
    tags: ['finance', 'report'],
  },
  {
    id: '2',
    name: 'Product Roadmap 2024',
    type: 'doc',
    size: '1.2 MB',
    uploadedAt: '1 week ago',
    owner: 'Alex Johnson',
    tags: ['product', 'planning'],
  },
  {
    id: '3',
    name: 'Market Analysis',
    type: 'pdf',
    size: '3.8 MB',
    uploadedAt: '3 days ago',
    owner: 'Maria Garcia',
    tags: ['analysis', 'market'],
  },
  {
    id: '4',
    name: 'Brand Guidelines',
    type: 'image',
    size: '5.2 MB',
    uploadedAt: '1 week ago',
    owner: 'Design Team',
    tags: ['branding', 'design'],
  },
  {
    id: '5',
    name: 'API Documentation',
    type: 'doc',
    size: '890 KB',
    uploadedAt: '5 days ago',
    owner: 'Engineering',
    tags: ['api', 'docs'],
  },
  {
    id: '6',
    name: 'Customer Testimonials',
    type: 'text',
    size: '456 KB',
    uploadedAt: '2 weeks ago',
    owner: 'Sales',
    tags: ['marketing', 'testimonials'],
  },
]

const getIcon = (type: string) => {
  const iconClass = 'h-8 w-8'
  switch (type) {
    case 'pdf':
      return <FileType className={`${iconClass} text-red-500`} />
    case 'image':
      return <Image className={`${iconClass} text-blue-500`} />
    case 'doc':
      return <FileText className={`${iconClass} text-purple-500`} />
    default:
      return <FileText className={`${iconClass} text-gray-500`} />
  }
}

export default function DocumentsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        animate="animate"
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Documents</h1>
          <p className="text-muted-foreground">Manage and organize all your knowledge documents</p>
        </div>
        <Button size="lg" className="gap-2">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      </motion.div>

      {/* Upload Zone */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        animate="animate"
        className="border-2 border-dashed border-border rounded-lg bg-card/50 backdrop-blur p-12 text-center hover:border-primary transition-colors cursor-pointer"
      >
        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="font-semibold text-foreground mb-1">Drop files here or click to upload</h3>
        <p className="text-sm text-muted-foreground">
          Supported formats: PDF, DOC, TXT, IMAGES (Max 50MB)
        </p>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        variants={fadeInUpVariants}
        initial="initial"
        animate="animate"
        className="flex flex-col sm:flex-row gap-4 items-center justify-between"
      >
        <div className="w-full sm:flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-secondary pl-9 pr-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {/* Documents Grid/List */}
      <motion.div
        variants={staggerContainerVariants}
        initial="initial"
        animate="animate"
        className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-3'}
      >
        {documents.map((doc) => (
          <motion.div
            key={doc.id}
            variants={fadeInUpVariants}
          >
            {viewMode === 'grid' ? (
              // Grid view
              <Card className="border border-border/50 bg-card/50 backdrop-blur p-4 hover:border-primary transition-colors group cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                    {getIcon(doc.type)}
                  </div>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
                <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{doc.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{doc.size}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Calendar className="h-3 w-3" />
                  {doc.uploadedAt}
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {doc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 text-xs">
                    <Eye className="h-3 w-3" />
                    View
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 text-xs">
                    <Share2 className="h-3 w-3" />
                    Share
                  </Button>
                </div>
              </Card>
            ) : (
              // List view
              <Card className="border border-border/50 bg-card/50 backdrop-blur p-4 flex items-center justify-between hover:bg-card transition-colors group">
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-2 bg-muted rounded-lg">
                    {getIcon(doc.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{doc.name}</h3>
                    <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                      <span>{doc.size}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {doc.uploadedAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {doc.owner}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {doc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="hidden sm:inline-block px-2 py-1 text-xs bg-primary/10 text-primary rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-4">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
