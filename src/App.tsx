import { HashRouter, Routes, Route, Navigate } from 'react-router'
import { Suspense, lazy } from 'react'
import AppShell from './layouts/AppShell'
import LoginPage from './components/auth/LoginPage'
import RegisterPage from './components/auth/RegisterPage'
import { useAuthStore } from './stores/useAuthStore'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const LocationPage = lazy(() => import('./pages/LocationPage'))
const HealthPage = lazy(() => import('./pages/HealthPage'))
const ShelfPage = lazy(() => import('./pages/ShelfPage'))
const ProductPage = lazy(() => import('./pages/ProductPage'))
const CustomerPage = lazy(() => import('./pages/CustomerPage'))
const ContractPage = lazy(() => import('./pages/ContractPage'))
const ReportPage = lazy(() => import('./pages/ReportPage'))
const AssistantPage = lazy(() => import('./pages/AssistantPage'))
const PricingPage = lazy(() => import('./components/billing/PricingPage'))
const SubscriptionManager = lazy(() => import('./components/billing/SubscriptionManager'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-8 h-8 border-2 border-slate-700 border-t-amber-500 rounded-full animate-spin" />
    </div>
  )
}

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, isGuest } = useAuthStore()
  const hasAccess = isLoggedIn || isGuest
  if (!hasAccess) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Auth pages (no sidebar layout) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Main app with sidebar */}
        <Route element={<AppShell />}>
          <Route path="/" element={<Suspense fallback={<PageLoader />}><AuthGuard><Dashboard /></AuthGuard></Suspense>} />
          <Route path="/location" element={<Suspense fallback={<PageLoader />}><AuthGuard><LocationPage /></AuthGuard></Suspense>} />
          <Route path="/health" element={<Suspense fallback={<PageLoader />}><AuthGuard><HealthPage /></AuthGuard></Suspense>} />
          <Route path="/shelf" element={<Suspense fallback={<PageLoader />}><AuthGuard><ShelfPage /></AuthGuard></Suspense>} />
          <Route path="/product" element={<Suspense fallback={<PageLoader />}><AuthGuard><ProductPage /></AuthGuard></Suspense>} />
          <Route path="/customer" element={<Suspense fallback={<PageLoader />}><AuthGuard><CustomerPage /></AuthGuard></Suspense>} />
          <Route path="/contract" element={<Suspense fallback={<PageLoader />}><AuthGuard><ContractPage /></AuthGuard></Suspense>} />
          <Route path="/report" element={<Suspense fallback={<PageLoader />}><AuthGuard><ReportPage /></AuthGuard></Suspense>} />
          <Route path="/assistant" element={<Suspense fallback={<PageLoader />}><AuthGuard><AssistantPage /></AuthGuard></Suspense>} />
          <Route path="/pricing" element={<Suspense fallback={<PageLoader />}><AuthGuard><PricingPage /></AuthGuard></Suspense>} />
          <Route path="/subscription" element={<Suspense fallback={<PageLoader />}><AuthGuard><SubscriptionManager /></AuthGuard></Suspense>} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
