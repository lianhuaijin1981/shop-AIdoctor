import { Outlet } from 'react-router'
import AppSidebar from '../components/AppSidebar'
import AppHeader from '../components/AppHeader'

export default function AppShell() {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AppHeader />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
