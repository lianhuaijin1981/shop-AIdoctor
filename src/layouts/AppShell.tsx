import { Outlet } from 'react-router'
import { useEffect } from 'react'
import AppSidebar from '../components/AppSidebar'
import AppHeader from '../components/AppHeader'
import { useAuthStore } from '../stores/useAuthStore'

export default function AppShell() {
  const { isLoggedIn, isGuest, loadUser } = useAuthStore()
  const hasAccess = isLoggedIn || isGuest

  useEffect(() => {
    loadUser()
  }, [loadUser])

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {hasAccess && <AppSidebar />}
      <div className="flex-1 flex flex-col min-w-0">
        {hasAccess && <AppHeader />}
        <main className={hasAccess ? 'flex-1 overflow-auto p-4 md:p-6' : 'flex-1 overflow-auto'}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
