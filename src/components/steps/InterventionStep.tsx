import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Brain, DollarSign, TrendingDown, Check, X, Zap } from 'lucide-react'
import { EmployerCalculatorState } from '../../types/calculator'

interface InterventionStepProps {
  state: EmployerCalculatorState
  onChange: (field: keyof EmployerCalculatorState, value: any) => void
}

const InterventionStep: React.FC<InterventionStepProps> = ({ state, onChange }) => {
  const highRiskCount = Math.round(state.totalEmployees * (state.highRiskCardioPercentage / 100))
  const mediumRiskCount = Math.round(state.totalEmployees * (state.mediumRiskCardioPercentage / 100))
  const lowRiskCount = Math.round(state.totalEmployees * (state.lowRiskCardioPercentage / 100))
  
  // Mental health program enrollment based on at-risk employees (30% of those at risk for cardiodiabesity)
  const atRiskEmployeesTotal = highRiskCount + mediumRiskCount + lowRiskCount
  const mentalHealthCount = Math.round(atRiskEmployeesTotal * 0.30)

  return (
    <div className="space-y-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-left"
      >
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
          Treatment Options for Cardiodiabesity
        </h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          Evidence-based interventions that can significantly reduce healthcare costs and improve employee outcomes.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* GLP-1 Intervention Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
        >
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">GLP-1 Treatment</h4>
          </div>

          <p className="text-gray-200 mb-4 text-sm">
            Injectable medication that helps control blood sugar and promotes weight loss for cardiodiabesity management.
          </p>
        </motion.div>

        {/* Mental Health Intervention Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
        >
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-3">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">Mental Health Support</h4>
          </div>

          <p className="text-gray-200 mb-4 text-sm">
            Behavioral health programs that address the psychological barriers to managing cardiodiabesity effectively.
          </p>
        </motion.div>

        {/* Combined Impact Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
        >
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-3">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">Combined Approach</h4>
          </div>
          
          <p className="text-gray-200 mb-4 text-sm">
            When GLP-1 and mental health support work together, they create synergistic effects that amplify treatment success.
          </p>
        </motion.div>
      </div>

    </div>
  )
}

export default InterventionStep
