// ============================================
// Model Configuration Dialog
// Select AI model + enter API Key + test connection
// ============================================

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Badge } from '../components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs'
import { useModelStore } from '../stores/useModelStore'
import { MODEL_INFOS, getAdapter } from '../services/modelAdapters'
import type { ModelProvider } from '../types/model'
import { Cpu, CheckCircle, AlertCircle, ExternalLink, Eye, EyeOff, Sparkles } from 'lucide-react'

export default function ModelConfig() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'domestic' | 'international'>('domestic')
  const [testing, setTesting] = useState<ModelProvider | null>(null)
  const [testResult, setTestResult] = useState<{ provider: ModelProvider; ok: boolean; msg: string } | null>(null)
  const [showKey, setShowKey] = useState<Record<ModelProvider, boolean>>({
    mock: false, kimi: false, doubao: false, qianwen: false,
    glm: false, deepseek: false, minimax: false,
    claude: false, gemini: false, openai: false,
  })

  // Listen for sidebar "open-model-config" event
  useEffect(() => {
    const handler = () => setOpen(true)
    window.addEventListener('open-model-config', handler)
    return () => window.removeEventListener('open-model-config', handler)
  }, [])

  const currentProvider = useModelStore((s) => s.currentProvider)
  const configs = useModelStore((s) => s.configs)
  const setCurrentProvider = useModelStore((s) => s.setCurrentProvider)
  const setConfig = useModelStore((s) => s.setConfig)

  const domestic = ['kimi', 'doubao', 'qianwen', 'glm', 'deepseek', 'minimax'] as ModelProvider[]
  const international = ['claude', 'gemini', 'openai'] as ModelProvider[]
  const providers = tab === 'domestic' ? domestic : international

  const handleTest = async (provider: ModelProvider) => {
    if (provider === 'mock') {
      setTestResult({ provider, ok: true, msg: '模拟模式无需测试，可直接使用' })
      return
    }

    const cfg = configs[provider]
    if (!cfg.apiKey) {
      setTestResult({ provider, ok: false, msg: '请先输入 API Key' })
      return
    }

    setTesting(provider)
    setTestResult(null)

    try {
      const adapter = getAdapter(provider)
      await adapter.chat({
        prompt: '请回复"连接成功"两个字，不要添加任何其他内容。',
        apiKey: cfg.apiKey,
        baseUrl: cfg.baseUrl,
        temperature: 0,
        maxTokens: 10,
      })
      setTestResult({ provider, ok: true, msg: '连接成功' })
    } catch (err) {
      setTestResult({
        provider,
        ok: false,
        msg: err instanceof Error ? err.message : '连接失败',
      })
    } finally {
      setTesting(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-slate-100 transition-colors text-sm">
          <Cpu className="w-4 h-4" />
          <span className="hidden sm:inline">AI模型</span>
          <Badge variant="outline" className="text-[10px] px-1 py-0 border-amber-500/30 text-amber-400">
            {currentProvider === 'mock' ? '模拟' : MODEL_INFOS[currentProvider]?.name}
          </Badge>
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl bg-slate-900 border-slate-700 text-slate-100 max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="w-5 h-5 text-amber-400" />
            AI 大模型配置
          </DialogTitle>
          <p className="text-sm text-slate-400 mt-1">
            选择您偏好的 AI 模型提供商，输入 API Key 后即可启用真实 AI 分析。
            默认使用模拟模式，无需配置即可体验完整功能。
          </p>
        </DialogHeader>

        <Tabs value={tab} onValueChange={(v) => setTab(v as 'domestic' | 'international')}>
          <TabsList className="bg-slate-800 border border-slate-700">
            <TabsTrigger value="domestic" className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-950">
              国内模型
            </TabsTrigger>
            <TabsTrigger value="international" className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-950">
              国际模型
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Mock mode card */}
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${currentProvider === 'mock' ? 'bg-emerald-500' : 'bg-slate-600'}`} />
              <div>
                <div className="font-medium text-slate-200">模拟模式</div>
                <div className="text-xs text-slate-400">使用预置数据，无需 API Key，适合体验和演示</div>
              </div>
            </div>
            <Button
              size="sm"
              variant={currentProvider === 'mock' ? 'default' : 'outline'}
              onClick={() => setCurrentProvider('mock')}
              className={currentProvider === 'mock' ? 'bg-emerald-600 hover:bg-emerald-700' : 'border-slate-600'}
            >
              {currentProvider === 'mock' ? '使用中' : '切换'}
            </Button>
          </div>
        </div>

        {/* Provider cards */}
        <div className="space-y-3">
          {providers.map((provider) => {
            const info = MODEL_INFOS[provider]
            const cfg = configs[provider]
            const isActive = currentProvider === provider
            const isTesting = testing === provider
            const tested = testResult?.provider === provider

            return (
              <div
                key={provider}
                className={`rounded-lg border p-4 transition-colors ${
                  isActive
                    ? 'border-amber-500/50 bg-amber-500/5'
                    : 'border-slate-700 bg-slate-800/50 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-slate-200">{info.name}</span>
                      <Badge variant="outline" className="text-[10px] border-slate-600 text-slate-400">
                        {info.vendor}
                      </Badge>
                      {info.supportsVision && (
                        <Badge className="text-[10px] bg-sky-500/10 text-sky-400 border-sky-500/20">多模态</Badge>
                      )}
                      {info.recommended && (
                        <Badge className="text-[10px] bg-amber-500/10 text-amber-400 border-amber-500/20">推荐</Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{info.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={info.apiKeyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-500 hover:text-amber-400 flex items-center gap-0.5 transition-colors"
                    >
                      获取 Key <ExternalLink className="w-3 h-3" />
                    </a>
                    <Button
                      size="sm"
                      variant={isActive ? 'default' : 'outline'}
                      onClick={() => setCurrentProvider(provider)}
                      className={isActive ? 'bg-amber-500 hover:bg-amber-600 text-slate-950' : 'border-slate-600 text-slate-300'}
                    >
                      {isActive ? '使用中' : '启用'}
                    </Button>
                  </div>
                </div>

                {/* API Key input */}
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-slate-400">API Key</Label>
                    <div className="relative">
                      <Input
                        type={showKey[provider] ? 'text' : 'password'}
                        value={cfg.apiKey}
                        onChange={(e) => setConfig(provider, { apiKey: e.target.value })}
                        placeholder={`输入 ${info.vendor} API Key`}
                        className="bg-slate-950 border-slate-700 text-slate-200 text-sm pr-9"
                      />
                      <button
                        onClick={() => setShowKey((s) => ({ ...s, [provider]: !s[provider] }))}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                      >
                        {showKey[provider] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs text-slate-400">Base URL（可选）</Label>
                    <Input
                      value={cfg.baseUrl}
                      onChange={(e) => setConfig(provider, { baseUrl: e.target.value })}
                      placeholder={info.defaultBaseUrl}
                      className="bg-slate-950 border-slate-700 text-slate-200 text-sm"
                    />
                  </div>
                </div>

                {/* Test button + result */}
                <div className="mt-3 flex items-center gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleTest(provider)}
                    disabled={isTesting || !cfg.apiKey}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    {isTesting ? '测试中...' : '测试连接'}
                  </Button>

                  {tested && (
                    <div className={`flex items-center gap-1 text-xs ${testResult?.ok ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {testResult?.ok ? <CheckCircle className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                      {testResult?.msg}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-xs text-slate-500 mt-2 border-t border-slate-700 pt-3">
          <p>提示：API Key 仅保存在您的浏览器本地存储中，不会上传到任何服务器。</p>
          <p className="mt-1">多模态模型支持图片分析（货架诊断、选址街景等场景），推荐选择 Kimi、Gemini 或 GPT-4o。</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
