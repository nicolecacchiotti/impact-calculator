import React from 'react'
import { motion } from 'framer-motion'
import { Calculator, Loader2, TrendingUp, Users, Heart, Brain } from 'lucide-react'
import { EmployerCalculatorState } from '../../types/calculator'

interface CalculationStepProps {
  state: EmployerCalculatorState
  onCalculate: () => void
  isCalculating: boolean
}

const CalculationStep: React.FC<CalculationStepProps> = ({ state, onCalculate, isCalculating }) => {
  const highRiskCount = Math.round(state.totalEmployees * (state.highRiskCardioPercentage / 100))
  const mediumRiskCount = Math.round(state.totalEmployees * (state.mediumRiskCardioPercentage / 100))
  const lowRiskCount = Math.round(state.totalEmployees * (state.lowRiskCardioPercentage / 100))
  
  // Mental health program enrollment based on at-risk employees (30% of those at risk for cardiodiabesity)
  const atRiskEmployeesTotal = highRiskCount + mediumRiskCount + lowRiskCount
  const mentalHealthCount = Math.round(atRiskEmployeesTotal * 0.30)

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Calculator className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Calculate</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We'll now generate your comprehensive 10-year cost projection based on your inputs. 
          This analysis will show the potential impact of your selected interventions.
        </p>
      </motion.div>


      {/* Calculate Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <motion.button
          onClick={onCalculate}
          disabled={isCalculating}
          className={`inline-flex items-center gap-4 px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 ${
            isCalculating
              ? 'bg-gray-400 text-white cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-700 hover:to-accent-700 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'
          }`}
          style={{ pointerEvents: isCalculating ? 'none' : 'auto' }}
          whileHover={!isCalculating ? { scale: 1.05 } : {}}
          whileTap={!isCalculating ? { scale: 0.95 } : {}}
        >
          {isCalculating ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Calculating 10-Year Impact...
            </>
          ) : (
            <>
              <Calculator className="w-6 h-6" />
              Calculate 10-Year Impact
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Calculation Progress */}
      {isCalculating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-4">
              <div className="text-lg font-semibold text-gray-900 mb-2">Processing Your Data</div>
              <div className="text-sm text-gray-600">This may take a few moments...</div>
            </div>
            
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                <span>Analyzing population risk factors...</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                <span>Calculating intervention costs...</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.3 }}
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                <span>Generating 10-year projections...</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}

      {/* What You'll Get */}
      {!isCalculating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">What You'll Receive</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900 mb-1">10-Year Projections</div>
              <div className="text-sm text-gray-600">Year-by-year cost analysis</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <Calculator className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900 mb-1">ROI Analysis</div>
              <div className="text-sm text-gray-600">Return on investment metrics</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <div className="font-medium text-gray-900 mb-1">Population Impact</div>
              <div className="text-sm text-gray-600">Employee-specific benefits</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default CalculationStep
