// ============================================
// Model Configuration Store (Zustand + localStorage persistence)
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ModelProvider, ModelConfig } from '../types/model'
import { MODEL_INFOS } from '../services/modelAdapters'

function createDefaultConfig(provider: ModelProvider): ModelConfig {
  const info = MODEL_INFOS[provider]
  return {
    provider,
    apiKey: '',
    baseUrl: info.defaultBaseUrl,
    modelId: info.modelId,
    enabled: provider === 'mock',
    temperature: 0.7,
    maxTokens: 4096,
  }
}

interface ModelState {
  currentProvider: ModelProvider
  configs: Record<ModelProvider, ModelConfig>
  setCurrentProvider: (provider: ModelProvider) => void
  setConfig: (provider: ModelProvider, config: Partial<ModelConfig>) => void
  getActiveConfig: () => ModelConfig | null
  getAllModelInfos: () => Array<{ provider: ModelProvider; name: string; vendor: string; description: string; recommended: boolean; supportsVision: boolean }>
}

export const useModelStore = create<ModelState>()(
  persist(
    (set, get) => ({
      currentProvider: 'mock',

      configs: {
        mock: createDefaultConfig('mock'),
        kimi: createDefaultConfig('kimi'),
        doubao: createDefaultConfig('doubao'),
        qianwen: createDefaultConfig('qianwen'),
        glm: createDefaultConfig('glm'),
        deepseek: createDefaultConfig('deepseek'),
        minimax: createDefaultConfig('minimax'),
        claude: createDefaultConfig('claude'),
        gemini: createDefaultConfig('gemini'),
        openai: createDefaultConfig('openai'),
      },

      setCurrentProvider(provider) {
        set({ currentProvider: provider })
      },

      setConfig(provider, partial) {
        set((state) => ({
          configs: {
            ...state.configs,
            [provider]: { ...state.configs[provider], ...partial },
          },
        }))
      },

      getActiveConfig() {
        const { currentProvider, configs } = get()
        return configs[currentProvider] || null
      },

      getAllModelInfos() {
        return Object.entries(MODEL_INFOS).map(([provider, info]) => ({
          provider: provider as ModelProvider,
          name: info.name,
          vendor: info.vendor,
          description: info.description,
          recommended: info.recommended,
          supportsVision: info.supportsVision,
        }))
      },
    }),
    { name: 'model-config-store' }
  )
)
