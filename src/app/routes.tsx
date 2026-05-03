import { lazy } from 'react'
import { Navigate } from 'react-router'
import AppShell from '../layouts/AppShell'

const Dashboard = lazy(() => import('../pages/Dashboard'))
const LocationPage = lazy(() => import('../pages/LocationPage'))
const HealthPage = lazy(() => import('../pages/HealthPage'))
const ShelfPage = lazy(() => import('../pages/ShelfPage'))
const ProductPage = lazy(() => import('../pages/ProductPage'))
const CustomerPage = lazy(() => import('../pages/CustomerPage'))
const ContractPage = lazy(() => import('../pages/ContractPage'))
const ReportPage = lazy(() => import('../pages/ReportPage'))
const AssistantPage = lazy(() => import('../pages/AssistantPage'))

export const routes = [
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Dashboard /> },
      { path: '/location', element: <LocationPage /> },
      { path: '/health', element: <HealthPage /> },
      { path: '/shelf', element: <ShelfPage /> },
      { path: '/product', element: <ProductPage /> },
      { path: '/customer', element: <CustomerPage /> },
      { path: '/contract', element: <ContractPage /> },
      { path: '/report', element: <ReportPage /> },
      { path: '/assistant', element: <AssistantPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
