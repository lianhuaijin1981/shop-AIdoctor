import { useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router'

const modulePaths: Record<string, string> = {
  dashboard: '/',
  location: '/location',
  health: '/health',
  shelf: '/shelf',
  product: '/product',
  customer: '/customer',
  contract: '/contract',
  report: '/report',
  assistant: '/assistant',
}

export function useModuleNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  const activeModule = Object.entries(modulePaths).find(([, path]) => path === location.pathname)?.[0] || 'dashboard'

  const goTo = useCallback(
    (module: string) => {
      const path = modulePaths[module]
      if (path) navigate(path)
    },
    [navigate]
  )

  const isActive = useCallback(
    (module: string) => activeModule === module,
    [activeModule]
  )

  return { activeModule, goTo, isActive, modulePaths }
}
