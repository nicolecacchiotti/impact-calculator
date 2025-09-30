export interface EmployerCalculatorState {
  totalEmployees: number
  highRiskCardioPercentage: number
  mediumRiskCardioPercentage: number
  lowRiskCardioPercentage: number
  includeGLP1: boolean
  includeMentalHealth: boolean
  currentStep: number
  completedSteps: number[]
}

export interface CalculatorStep {
  id: number
  title: string
  description: string
  isComplete: boolean
  isActive: boolean
}

export interface CostProjection {
  year: number
  withoutIntervention: number
  withGLP1: number
  withMentalHealth: number
  withBothInterventions: number
}

export interface EmployerCalculationResults {
  totalEmployees: number
  projectionYears: CostProjection[]
  totalCostWithoutIntervention: number
  totalCostWithInterventions: number
  totalSavings: number
  roiPercentage: number
  interventionCosts: {
    glp1Annual: number
    mentalHealthAnnual: number
    totalAnnual: number
  }
  populationBreakdown: {
    highRiskCardio: number
    mediumRiskCardio: number
    lowRiskCardio: number
    mentalHealthRisk: number
  }
}

export interface InputFieldProps {
  label: string
  value: number | string
  onChange: (value: any) => void
  type?: 'number' | 'select' | 'slider'
  options?: Array<{ value: string; label: string }>
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
}
