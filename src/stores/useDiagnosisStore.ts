import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  LocationResult,
  HealthResult,
  ShelfResult,
  ProductResult,
  CustomerResult,
  ContractResult,
  ReportResult,
} from '../types'

interface DiagnosisState {
  locationResult: LocationResult | null
  healthResult: HealthResult | null
  shelfResult: ShelfResult | null
  productResult: ProductResult | null
  customerResult: CustomerResult | null
  contractResult: ContractResult | null
  reportResult: ReportResult | null
  activeModule: string
  isAnalyzing: boolean
  setLocationResult: (r: LocationResult | null) => void
  setHealthResult: (r: HealthResult | null) => void
  setShelfResult: (r: ShelfResult | null) => void
  setProductResult: (r: ProductResult | null) => void
  setCustomerResult: (r: CustomerResult | null) => void
  setContractResult: (r: ContractResult | null) => void
  setReportResult: (r: ReportResult | null) => void
  setActiveModule: (m: string) => void
  setIsAnalyzing: (v: boolean) => void
  resetAll: () => void
}

export const useDiagnosisStore = create<DiagnosisState>()(
  persist(
    (set) => ({
      locationResult: null,
      healthResult: null,
      shelfResult: null,
      productResult: null,
      customerResult: null,
      contractResult: null,
      reportResult: null,
      activeModule: 'dashboard',
      isAnalyzing: false,
      setLocationResult: (r) => set({ locationResult: r }),
      setHealthResult: (r) => set({ healthResult: r }),
      setShelfResult: (r) => set({ shelfResult: r }),
      setProductResult: (r) => set({ productResult: r }),
      setCustomerResult: (r) => set({ customerResult: r }),
      setContractResult: (r) => set({ contractResult: r }),
      setReportResult: (r) => set({ reportResult: r }),
      setActiveModule: (m) => set({ activeModule: m }),
      setIsAnalyzing: (v) => set({ isAnalyzing: v }),
      resetAll: () =>
        set({
          locationResult: null,
          healthResult: null,
          shelfResult: null,
          productResult: null,
          customerResult: null,
          contractResult: null,
          reportResult: null,
          activeModule: 'dashboard',
          isAnalyzing: false,
        }),
    }),
    { name: 'diagnosis-store' }
  )
)
