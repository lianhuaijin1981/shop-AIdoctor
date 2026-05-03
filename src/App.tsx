import { HashRouter, Routes, Route } from 'react-router'
import { Suspense, lazy } from 'react'
import AppShell from './layouts/AppShell'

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

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
          <Route path="/location" element={<Suspense fallback={<PageLoader />}><LocationPage /></Suspense>} />
          <Route path="/health" element={<Suspense fallback={<PageLoader />}><HealthPage /></Suspense>} />
          <Route path="/shelf" element={<Suspense fallback={<PageLoader />}><ShelfPage /></Suspense>} />
          <Route path="/product" element={<Suspense fallback={<PageLoader />}><ProductPage /></Suspense>} />
          <Route path="/customer" element={<Suspense fallback={<PageLoader />}><CustomerPage /></Suspense>} />
          <Route path="/contract" element={<Suspense fallback={<PageLoader />}><ContractPage /></Suspense>} />
          <Route path="/report" element={<Suspense fallback={<PageLoader />}><ReportPage /></Suspense>} />
          <Route path="/assistant" element={<Suspense fallback={<PageLoader />}><AssistantPage /></Suspense>} />
          <Route path="/pricing" element={<Suspense fallback={<PageLoader />}><PricingPage /></Suspense>} />
          <Route path="/subscription" element={<Suspense fallback={<PageLoader />}><SubscriptionManager /></Suspense>} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
