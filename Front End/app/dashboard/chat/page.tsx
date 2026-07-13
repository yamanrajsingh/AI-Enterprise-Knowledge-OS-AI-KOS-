'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  Plus,
  Settings2,
  MessageSquare,
  Copy,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Paperclip,
  Mic,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/utils/animations'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hey! I\'m your AI knowledge assistant. I can help you search documents, answer questions, and analyze information. What would you like to know?',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = () => {
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'This is a simulated response. In production, this would be connected to your AI backend for real streaming responses. The message would support markdown formatting, code blocks, and rich content.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setLoading(false)
    }, 1000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - Conversation History */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="hidden lg:flex lg:flex-col lg:w-64 border-r border-border bg-card/50 backdrop-blur"
      >
        <div className="p-4 border-b border-border">
          <Button className="w-full gap-2" size="sm">
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto space-y-2 p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-3 rounded-lg text-sm cursor-pointer transition-colors ${
                i === 0
                  ? 'bg-primary text-white'
                  : 'text-muted-foreground hover:bg-muted'
              }`}
            >
              <p className="truncate font-medium">
                {i === 0 ? 'Current Conversation' : `Previous Chat ${i}`}
              </p>
              <p className="text-xs opacity-75 truncate">
                Discussion about AI and knowledge management
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Chat Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-border bg-card/50 backdrop-blur px-6 py-4 flex items-center justify-between"
        >
          <div>
            <h1 className="font-semibold text-foreground">Knowledge Assistant</h1>
            <p className="text-sm text-muted-foreground">GPT-4 • Context: Enterprise Docs</p>
          </div>
          <Button variant="ghost" size="icon">
            <Settings2 className="h-4 w-4" />
          </Button>
        </motion.div>

        {/* Messages Area */}
        <motion.div
          ref={scrollRef}
          className="flex-1 overflow-y-auto"
          variants={staggerContainerVariants}
          initial="initial"
          animate="animate"
        >
          <div className="max-w-4xl mx-auto p-6 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                variants={fadeInUpVariants}
                className={`flex gap-4 ${
                  message.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-accent text-white'
                  }`}
                >
                  {message.role === 'user' ? 'U' : 'AI'}
                </div>

                {/* Message Content */}
                <div
                  className={`flex-1 max-w-2xl ${
                    message.role === 'user' ? 'text-right' : ''
                  }`}
                >
                  <Card
                    className={`p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-white border-primary'
                        : 'bg-card border-border'
                    }`}
                  >
                    <p className="leading-relaxed">{message.content}</p>
                  </Card>

                  {/* Message Actions */}
                  {message.role === 'assistant' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-2 mt-2 justify-start text-xs"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        title="Copy"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        title="Regenerate"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        title="Helpful"
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        title="Not helpful"
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Loading indicator */}
            <AnimatePresence>
              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex gap-4"
                >
                  <div className="h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0">
                    AI
                  </div>
                  <Card className="p-4 bg-card border-border">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-border bg-card/50 backdrop-blur p-6"
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              {/* Input */}
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex gap-2">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything about your documents..."
                    className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={2}
                  />
                  <div className="flex flex-col gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      title="Attach file"
                    >
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      title="Voice input"
                    >
                      <Mic className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Quick prompts */}
                <div className="flex flex-wrap gap-2 text-xs">
                  {['Summarize', 'Analyze', 'Extract entities', 'Generate report'].map(
                    (prompt) => (
                      <Button
                        key={prompt}
                        variant="outline"
                        size="sm"
                        onClick={() => setInput(prompt)}
                        className="text-xs"
                      >
                        {prompt}
                      </Button>
                    )
                  )}
                </div>
              </div>

              {/* Send Button */}
              <div className="flex flex-col justify-end">
                <Button
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!input.trim() || loading}
                  className="gap-2"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Footer info */}
            <p className="text-xs text-muted-foreground mt-4">
              AI Assistant can make mistakes. Verify important information.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
