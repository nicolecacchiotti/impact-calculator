import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator, TrendingUp, Heart, DollarSign, Users, Building } from 'lucide-react'
import EmployerInputSection from './EmployerInputSection'
import EmployerResultsDisplay from './EmployerResultsDisplay'
import { EmployerCalculatorState, EmployerCalculationResults, CostProjection } from '../types/calculator'

const ImpactCalculator: React.FC = () => {
  const [calculatorState, setCalculatorState] = useState<EmployerCalculatorState>({
    totalEmployees: 1000,
    highRiskCardioPercentage: 15,
    mediumRiskCardioPercentage: 25,
    lowRiskCardioPercentage: 60,
    mentalHealthRiskPercentage: 30,
    includeGLP1: true,
    includeMentalHealth: true
  })

  const [results, setResults] = useState<EmployerCalculationResults | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateEmployerImpact = async () => {
    setIsCalculating(true)
    
    // Simulate calculation delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Calculate population breakdown
    const highRiskCount = Math.round(calculatorState.totalEmployees * (calculatorState.highRiskCardioPercentage / 100))
    const mediumRiskCount = Math.round(calculatorState.totalEmployees * (calculatorState.mediumRiskCardioPercentage / 100))
    const lowRiskCount = Math.round(calculatorState.totalEmployees * (calculatorState.lowRiskCardioPercentage / 100))
    const mentalHealthCount = Math.round(calculatorState.totalEmployees * (calculatorState.mentalHealthRiskPercentage / 100))

    // Base cost data from your spreadsheet
    const baseCosts = {
      highRisk: { year1: 14000, year5: 25100, year10: 11900 },
      mediumRisk: { year1: 6150, year5: 7476, year10: 9541 },
      lowRisk: { year1: 6150, year5: 7476, year10: 9541 },
      mentalHealth: { year1: 8000, year5: 12000, year10: 15000 }
    }

    // GLP-1 intervention costs and savings
    const glp1Cost = 12000 // Annual cost per person for GLP-1
    const glp1SavingsMultiplier = 0.6 // 40% cost reduction based on your data

    // Mental health intervention costs and savings  
    const mentalHealthCost = 2000 // Annual cost per person for mental health support
    const mentalHealthSavingsMultiplier = 0.8 // 20% cost reduction

    // Generate 10-year projections
    const projectionYears: CostProjection[] = []
    let totalWithoutIntervention = 0
    let totalWithInterventions = 0

    for (let year = 1; year <= 10; year++) {
      // Calculate cost progression (linear interpolation between key years)
      const getYearCost = (baseCost: any, year: number) => {
        if (year <= 1) return baseCost.year1
        if (year <= 5) {
          const progress = (year - 1) / 4
          return baseCost.year1 + (baseCost.year5 - baseCost.year1) * progress
        }
        const progress = (year - 5) / 5
        return baseCost.year5 + (baseCost.year10 - baseCost.year5) * progress
      }

      const highRiskYearCost = getYearCost(baseCosts.highRisk, year)
      const mediumRiskYearCost = getYearCost(baseCosts.mediumRisk, year)
      const lowRiskYearCost = getYearCost(baseCosts.lowRisk, year)
      const mentalHealthYearCost = getYearCost(baseCosts.mentalHealth, year)

      // Without intervention costs
      const withoutIntervention = 
        (highRiskCount * highRiskYearCost) +
        (mediumRiskCount * mediumRiskYearCost) +
        (lowRiskCount * lowRiskYearCost) +
        (mentalHealthCount * mentalHealthYearCost)

      // With GLP-1 intervention
      const withGLP1 = calculatorState.includeGLP1 ? 
        (highRiskCount * (highRiskYearCost * glp1SavingsMultiplier + glp1Cost)) +
        (mediumRiskCount * mediumRiskYearCost) +
        (lowRiskCount * lowRiskYearCost) +
        (mentalHealthCount * mentalHealthYearCost)
        : withoutIntervention

      // With mental health intervention
      const withMentalHealth = calculatorState.includeMentalHealth ?
        (highRiskCount * highRiskYearCost) +
        (mediumRiskCount * mediumRiskYearCost) +
        (lowRiskCount * lowRiskYearCost) +
        (mentalHealthCount * (mentalHealthYearCost * mentalHealthSavingsMultiplier + mentalHealthCost))
        : withoutIntervention

      // With both interventions
      const withBothInterventions = 
        (calculatorState.includeGLP1 && calculatorState.includeMentalHealth) ?
        (highRiskCount * (highRiskYearCost * glp1SavingsMultiplier + glp1Cost)) +
        (mediumRiskCount * mediumRiskYearCost) +
        (lowRiskCount * lowRiskYearCost) +
        (mentalHealthCount * (mentalHealthYearCost * mentalHealthSavingsMultiplier + mentalHealthCost))
        : (calculatorState.includeGLP1 ? withGLP1 : (calculatorState.includeMentalHealth ? withMentalHealth : withoutIntervention))

      projectionYears.push({
        year,
        withoutIntervention,
        withGLP1,
        withMentalHealth,
        withBothInterventions
      })

      totalWithoutIntervention += withoutIntervention
      totalWithInterventions += withBothInterventions
    }

    const totalSavings = totalWithoutIntervention - totalWithInterventions
    const roiPercentage = ((totalSavings / (totalWithInterventions - totalWithoutIntervention + totalSavings)) * 100)

    const results: EmployerCalculationResults = {
      totalEmployees: calculatorState.totalEmployees,
      projectionYears,
      totalCostWithoutIntervention,
      totalCostWithInterventions,
      totalSavings,
      roiPercentage: Math.max(0, roiPercentage),
      interventionCosts: {
        glp1Annual: calculatorState.includeGLP1 ? highRiskCount * glp1Cost : 0,
        mentalHealthAnnual: calculatorState.includeMentalHealth ? mentalHealthCount * mentalHealthCost : 0,
        totalAnnual: (calculatorState.includeGLP1 ? highRiskCount * glp1Cost : 0) + 
                    (calculatorState.includeMentalHealth ? mentalHealthCount * mentalHealthCost : 0)
      },
      populationBreakdown: {
        highRiskCardio: highRiskCount,
        mediumRiskCardio: mediumRiskCount,
        lowRiskCardio: lowRiskCount,
        mentalHealthRisk: mentalHealthCount
      }
    }
    
    setResults(results)
    setIsCalculating(false)
  }

  const handleInputChange = (field: keyof EmployerCalculatorState, value: any) => {
    setCalculatorState(prev => ({
      ...prev,
      [field]: value
    }))
    // Clear results when inputs change
    setResults(null)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-effect rounded-3xl p-8 mb-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center">
            <Building className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Employer Health Plan Calculator</h2>
            <p className="text-gray-600">Configure your employee population and intervention options</p>
          </div>
        </div>

        <EmployerInputSection
          state={calculatorState}
          onChange={handleInputChange}
          onCalculate={calculateEmployerImpact}
          isCalculating={isCalculating}
        />
      </motion.div>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            <EmployerResultsDisplay results={results} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Stats Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {[
          {
            icon: Heart,
            title: "GLP-1 Impact",
            description: "GLP-1 interventions show 40% cost reduction for high-risk cardiodiabetes",
            color: "text-red-600"
          },
          {
            icon: TrendingUp,
            title: "Mental Health ROI",
            description: "Mental health support reduces related costs by 20% annually",
            color: "text-green-600"
          },
          {
            icon: Users,
            title: "Population Health",
            description: "Targeted interventions improve outcomes for high-risk employees",
            color: "text-primary-600"
          }
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
            className="glass-effect rounded-2xl p-6 text-center"
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
            <h3 className="font-semibold text-gray-900 mb-2">{stat.title}</h3>
            <p className="text-sm text-gray-600">{stat.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ImpactCalculator
