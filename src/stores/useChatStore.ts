import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface ChatState {
  messages: ChatMessage[]
  isTyping: boolean
  addMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void
  setIsTyping: (v: boolean) => void
  clearMessages: () => void
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          content: '你好！我是AI店铺智能助手。我可以帮你诊断选址、经营、货架、选品、客群、合同等问题。请问有什么可以帮你的？',
          timestamp: new Date().toISOString(),
        },
      ],
      isTyping: false,
      addMessage: (msg) =>
        set((s) => ({
          messages: [
            ...s.messages,
            { ...msg, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, timestamp: new Date().toISOString() },
          ],
        })),
      setIsTyping: (v) => set({ isTyping: v }),
      clearMessages: () =>
        set({
          messages: [
            {
              id: 'welcome',
              role: 'assistant',
              content: '你好！我是AI店铺智能助手。我可以帮你诊断选址、经营、货架、选品、客群、合同等问题。请问有什么可以帮你的？',
              timestamp: new Date().toISOString(),
            },
          ],
        }),
    }),
    { name: 'chat-store' }
  )
)
