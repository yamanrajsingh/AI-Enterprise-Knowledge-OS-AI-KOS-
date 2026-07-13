import { useState, useCallback } from 'react'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
}

export function useAiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(
    async (userMessage: string) => {
      if (!userMessage.trim()) return

      // Add user message
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMsg])
      setIsLoading(true)

      try {
        // Simulate AI response streaming
        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: '',
          timestamp: new Date(),
          isStreaming: true,
        }

        setMessages((prev) => [...prev, assistantMsg])

        // Simulated streaming response
        const responses = [
          'I understand you want to ',
          userMessage,
          '. Let me help you with that.\n\n',
          'Based on your request, I can provide insights from your knowledge base. ',
          'This would typically connect to your AI provider for real responses.',
        ]

        for (const response of responses) {
          await new Promise((resolve) => setTimeout(resolve, 100))
          setMessages((prev) => {
            const last = prev[prev.length - 1]
            if (last.role === 'assistant') {
              return [
                ...prev.slice(0, -1),
                {
                  ...last,
                  content: last.content + response,
                },
              ]
            }
            return prev
          })
        }

        setMessages((prev) => {
          const last = prev[prev.length - 1]
          return [
            ...prev.slice(0, -1),
            {
              ...last,
              isStreaming: false,
            },
          ]
        })
      } catch (error) {
        console.error('Error sending message:', error)
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const clearMessages = useCallback(() => {
    setMessages([])
  }, [])

  return {
    messages,
    isLoading,
    sendMessage,
    clearMessages,
  }
}
