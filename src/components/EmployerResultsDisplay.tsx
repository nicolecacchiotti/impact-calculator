import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Users, Heart, Brain, BarChart3, TrendingDown } from 'lucide-react'
import { EmployerCalculationResults } from '../types/calculator'
import CostComparisonChart from './CostComparisonChart'

interface EmployerResultsDisplayProps {
  results: EmployerCalculationResults
  includeGLP1?: boolean
  includeMentalHealth?: boolean
}

const EmployerResultsDisplay: React.FC<EmployerResultsDisplayProps> = ({ results, includeGLP1 = false, includeMentalHealth = false }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatLargeCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`
    }
    return formatCurrency(amount)
  }

  return (
    <div className="space-y-4">
      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
      >
        <div className="text-center">
          {(includeGLP1 || includeMentalHealth) ? (
            <>
              <div className="text-4xl font-bold text-green-300 mb-4">
                {formatLargeCurrency(results.totalSavings)} Saved
              </div>
                  <p className="text-gray-200 px-10 text-lg mb-4">
                    By investing {formatLargeCurrency(results.interventionCosts.totalAnnual)} annually in the selected interventions{' '}
                    for your {results.populationBreakdown.highRiskCardio.toLocaleString()} at-risk employees, you could save{' '}
                    {formatLargeCurrency(results.totalSavings)} in healthcare costs over 10 years—delivering an average{' '}
                    <span className="font-semibold text-green-300">
                      {(results.roiPercentage / 10).toFixed(1)}% annual return
                    </span>{' '}
                    on your investment.
                  </p>
            </>
          ) : (
            <>
              <div className="text-4xl font-bold text-red-300 mb-4">
                {formatLargeCurrency(results.totalCostWithoutIntervention)} Total Cost
              </div>
              <p className="text-gray-200 px-10 text-lg mb-4">
                Without any preventative interventions, your {results.populationBreakdown.highRiskCardio.toLocaleString()} at-risk employees' 
                healthcare costs will increase by approximately{' '}
                <span className="font-semibold text-red-300">
                  5.5% annually
                </span>{' '}
                over 10 years due to escalating medical expenses. Select interventions above to see potential savings.
              </p>
            </>
          )}
        </div>
      </motion.div>

      {/* Line Chart Comparison */}
      <CostComparisonChart 
        results={results} 
        includeGLP1={includeGLP1}
        includeMentalHealth={includeMentalHealth}
      />
    </div>
  )
}

export default EmployerResultsDisplay
