import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Heart, Brain, Sliders, ChevronDown, ChevronUp } from 'lucide-react'
import { EmployerCalculationResults, EmployerCalculatorState } from '../../types/calculator'
import { calculateEmployerImpact } from '../../utils/calculationLogic'
import EmployerResultsDisplay from '../EmployerResultsDisplay'
import InputField from '../InputField'

interface ResultsStepProps {
  results: EmployerCalculationResults
  initialState: EmployerCalculatorState
}

const ResultsStep: React.FC<ResultsStepProps> = ({ results: initialResults, initialState }) => {
  const [filterState, setFilterState] = useState<EmployerCalculatorState>(initialState)
  const [results, setResults] = useState<EmployerCalculationResults>(initialResults)
  const [expandedSections, setExpandedSections] = useState({
    employeesAtRisk: true,
    interventions: true,
    impactSummary: true
  })

  // Recalculate results when filters change
  useEffect(() => {
    const newResults = calculateEmployerImpact(filterState)
    setResults(newResults)
  }, [filterState])

  const handleFilterChange = (field: keyof EmployerCalculatorState, value: any) => {
    setFilterState(prev => {
      const updated = { ...prev, [field]: value }
      
      // Auto-adjust percentages if changing cardiodiabesity risk
      if (field === 'highRiskCardioPercentage') {
        updated.lowRiskCardioPercentage = 100 - value
        updated.mediumRiskCardioPercentage = 0
      }
      
      return updated
    })
  }

  const highRiskCount = Math.round(filterState.totalEmployees * (filterState.highRiskCardioPercentage / 100))

  // Get company info from localStorage and employee size
  const companyName = localStorage.getItem('companyName') || 'Your Company'
  
  const getCompanySize = (employees: number) => {
    if (employees <= 99) return 'Small Business'
    if (employees <= 499) return 'Medium Sized Company'
    if (employees <= 999) return 'Large Business'
    if (employees <= 4999) return 'Enterprise'
    if (employees <= 9999) return 'Large Enterprise'
    return 'Global Enterprise'
  }

  const companySize = getCompanySize(filterState.totalEmployees)

  // Calculate individual intervention savings
  const formatLargeCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`
    }
    return `$${amount.toLocaleString()}`
  }

  // Calculate savings for individual interventions (as if each were implemented alone)
  const baselineCost = results.projectionYears.reduce((sum, year) => sum + year.withoutIntervention, 0)
  const glp1OnlyCost = results.projectionYears.reduce((sum, year) => sum + year.withGLP1, 0)
  const mentalHealthOnlyCost = results.projectionYears.reduce((sum, year) => sum + year.withMentalHealth, 0)
  
  // Individual savings show what each intervention would save if implemented alone
  const glp1Savings = baselineCost - glp1OnlyCost
  const mentalHealthSavings = baselineCost - mentalHealthOnlyCost

  return (
    <div className="flex gap-6 h-full">
      {/* Left Column - Filters (Condensed) */}
      <div className="w-80 flex-shrink-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20 h-full flex flex-col"
        >
          <div className="mb-6 pb-6 border-b border-white/20">
            {/* Main Title */}
            <h1 className="text-2xl font-bold text-white mb-3 leading-tight">
              Intervention Impact Simulator
            </h1>
            
            {/* Business details */}
            <div className="text-sm text-gray-300">
              <span className="font-medium">{companySize}</span> <span>~{filterState.totalEmployees.toLocaleString()} employees</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col space-y-6">
                {/* Cardiodiabesity Risk Slider */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-gray-200">
                    Employees at Risk
                  </label>
                  <div className="space-y-3">
                    {/* Label and Value Above Slider */}
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-medium text-gray-300">
                        at risk for cardiodiabesity
                      </span>
                      <span className="text-sm font-bold text-white">
                        {filterState.highRiskCardioPercentage}% ({highRiskCount.toLocaleString()} employees)
                      </span>
                    </div>
                    
                    {/* Slider */}
                    <div className="relative">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={filterState.highRiskCardioPercentage}
                        onChange={(e) => handleFilterChange('highRiskCardioPercentage', Number(e.target.value))}
                        className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${filterState.highRiskCardioPercentage}%, #e5e7eb ${filterState.highRiskCardioPercentage}%, #e5e7eb 100%)`
                        }}
                        title=""
                      />
                    </div>
                    
                    {/* Min/Max Values Below Slider */}
                    <div className="flex justify-between text-xs text-white mt-3">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>

            {/* Intervention Toggles */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-200">
                Interventions <span className="font-normal">(select)</span>
              </label>
              
              <div className="space-y-4">
                    <button
                      onClick={() => handleFilterChange('includeGLP1', !filterState.includeGLP1)}
                      className={`w-full py-5 px-4 rounded-lg border transition-all duration-200 ${
                        filterState.includeGLP1
                          ? 'border-yellow-400 bg-yellow-500/20 text-yellow-200'
                          : 'border-white/20 bg-white/5 text-gray-300 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          filterState.includeGLP1 ? 'bg-yellow-600' : 'bg-gray-500'
                        }`}>
                          <Heart className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-sm font-medium">GLP-1 Treatment</div>
                        </div>
                  </div>
                </button>

                <button
                  onClick={() => handleFilterChange('includeMentalHealth', !filterState.includeMentalHealth)}
                  className={`w-full py-5 px-4 rounded-lg border transition-all duration-200 ${
                    filterState.includeMentalHealth
                      ? 'border-purple-400 bg-purple-500/20 text-purple-200'
                      : 'border-white/20 bg-white/5 text-gray-300 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      filterState.includeMentalHealth ? 'bg-purple-600' : 'bg-gray-500'
                    }`}>
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                        <div className="flex-1 text-left">
                          <div className="text-sm font-medium">Mental Health Support</div>
                        </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Quick Stats - Push to bottom */}
            <div className="mt-auto space-y-3">
              <label className="block text-sm font-semibold text-gray-200">
                Impact Summary
              </label>
              <div className="bg-white/5 rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">At-Risk Employees:</span>
                  <span className="font-medium text-white">{highRiskCount.toLocaleString()}</span>
                </div>
                
                {/* Individual intervention savings */}
                
                {filterState.includeGLP1 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">
                      GLP-1 Savings{(filterState.includeGLP1 && filterState.includeMentalHealth) ? ' (alone)' : ''}:
                    </span>
                    <span className="font-medium text-green-300">
                      {formatLargeCurrency(glp1Savings)}
                    </span>
                  </div>
                )}
                
                {filterState.includeMentalHealth && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">
                      Mental Health Savings{(filterState.includeGLP1 && filterState.includeMentalHealth) ? ' (alone)' : ''}:
                    </span>
                    <span className="font-medium text-green-300">
                      {formatLargeCurrency(mentalHealthSavings)}
                    </span>
                  </div>
                )}
                
                {/* Total savings only if interventions are selected */}
                {(filterState.includeGLP1 || filterState.includeMentalHealth) && (
                  <>
                    <div className="border-t border-white/10 pt-2">
                      <div className="flex justify-between text-sm font-semibold">
                        <span className="text-gray-200">
                          {(filterState.includeGLP1 && filterState.includeMentalHealth) ? 'Combined Total Savings:' : 'Total Savings:'}
                        </span>
                        <span className="text-green-300">
                          {formatLargeCurrency(results.totalSavings)}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">ROI:</span>
                      <span className="font-medium text-green-300">
                        {results.roiPercentage.toFixed(1)}%
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column - Results (Expanded) */}
      <div className="flex-1 min-w-0">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <EmployerResultsDisplay 
            results={results} 
            includeGLP1={filterState.includeGLP1}
            includeMentalHealth={filterState.includeMentalHealth}
          />
        </motion.div>
      </div>
    </div>
  )
}

export default ResultsStep
