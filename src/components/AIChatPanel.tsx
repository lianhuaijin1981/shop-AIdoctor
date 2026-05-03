import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react'
import { useChatStore } from '../stores/useChatStore'
import { mockAssistantQA } from '../services/mockData'
import { cn } from '../lib/utils'

interface AIChatPanelProps {
  mini?: boolean
  className?: string
}

export default function AIChatPanel({ mini = false, className }: AIChatPanelProps) {
  const messages = useChatStore((s) => s.messages)
  const isTyping = useChatStore((s) => s.isTyping)
  const addMessage = useChatStore((s) => s.addMessage)
  const setIsTyping = useChatStore((s) => s.setIsTyping)
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim()) return
    const userContent = input.trim()
    setInput('')
    addMessage({ role: 'user', content: userContent })
    setIsTyping(true)

    await new Promise((r) => setTimeout(r, 1500))

    const matched = mockAssistantQA.find((qa) => userContent.includes(qa.q.slice(0, 6)))
    const reply = matched
      ? matched.a
      : '收到您的问题，我会尽快为您分析。目前系统正在处理中，您可以尝试在对应模块上传数据获取详细诊断报告。'

    addMessage({ role: 'assistant', content: reply })
    setIsTyping(false)
  }

  const heightClass = mini ? 'h-64' : 'h-96'

  return (
    <div className={cn('flex flex-col bg-slate-900 border border-slate-800 rounded-lg overflow-hidden', className)}>
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800 bg-slate-900/80">
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span className="text-sm font-medium text-slate-200">AI 智能助手</span>
        {isTyping && <Loader2 className="w-3 h-3 text-amber-400 animate-spin ml-auto" />}
      </div>

      <div ref={scrollRef} className={cn('flex-1 overflow-y-auto p-3 space-y-3', heightClass)}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn('flex gap-2', msg.role === 'user' ? 'flex-row-reverse' : 'flex-row')}
          >
            <div
              className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5',
                msg.role === 'user' ? 'bg-sky-500/20 text-sky-400' : 'bg-amber-500/20 text-amber-400'
              )}
            >
              {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div
              className={cn(
                'max-w-[80%] rounded-lg px-3 py-2 text-sm',
                msg.role === 'user'
                  ? 'bg-sky-500/10 text-sky-100 border border-sky-500/10'
                  : 'bg-slate-800 text-slate-200 border border-slate-700'
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
            </div>
          </div>
        )}
      </div>

      {!mini && (
        <div className="px-3 py-2 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入问题..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-2 rounded-md bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}
