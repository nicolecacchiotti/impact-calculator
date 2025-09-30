import React from 'react'
import { motion } from 'framer-motion'
import { Play, Loader2, Users, Heart, Brain } from 'lucide-react'
import { EmployerCalculatorState } from '../types/calculator'
import InputField from './InputField'

interface EmployerInputSectionProps {
  state: EmployerCalculatorState
  onChange: (field: keyof EmployerCalculatorState, value: any) => void
  onCalculate: () => void
  isCalculating: boolean
}

const EmployerInputSection: React.FC<EmployerInputSectionProps> = ({
  state,
  onChange,
  onCalculate,
  isCalculating
}) => {
  // Ensure percentages add up to 100% for cardiodiabetes risk
  const totalCardioPercentage = state.highRiskCardioPercentage + state.mediumRiskCardioPercentage + state.lowRiskCardioPercentage
  const isCardioPercentageValid = Math.abs(totalCardioPercentage - 100) < 1

  return (
    <div className="space-y-8">
      {/* Employee Population Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Employee Population</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          <InputField
            label="Total Number of Employees"
            value={state.totalEmployees}
            onChange={(value) => onChange('totalEmployees', value)}
            type="number"
            min={50}
            max={50000}
            step={50}
            suffix="employees"
          />
        </div>
      </div>

      {/* Cardiodiabetes Risk Distribution */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold text-gray-900">Cardiodiabetes Risk Distribution</h3>
          {!isCardioPercentageValid && (
            <span className="text-sm text-red-600 bg-red-50 px-2 py-1 rounded">
              Total must equal 100%
            </span>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            label="High Risk Cardiodiabetes"
            value={state.highRiskCardioPercentage}
            onChange={(value) => onChange('highRiskCardioPercentage', value)}
            type="slider"
            min={0}
            max={50}
            step={1}
            suffix="%"
          />
          <InputField
            label="Medium Risk Cardiodiabetes"
            value={state.mediumRiskCardioPercentage}
            onChange={(value) => onChange('mediumRiskCardioPercentage', value)}
            type="slider"
            min={0}
            max={70}
            step={1}
            suffix="%"
          />
          <InputField
            label="Low Risk Cardiodiabetes"
            value={state.lowRiskCardioPercentage}
            onChange={(value) => onChange('lowRiskCardioPercentage', value)}
            type="slider"
            min={0}
            max={90}
            step={1}
            suffix="%"
          />
        </div>
        
        <div className="text-center text-sm text-gray-600 bg-gray-50 p-3 rounded-xl">
          Current total: <span className={`font-semibold ${isCardioPercentageValid ? 'text-green-600' : 'text-red-600'}`}>
            {totalCardioPercentage}%
          </span>
          {isCardioPercentageValid && ' ✓'}
        </div>
      </div>

      {/* Mental Health Risk */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Mental Health Risk</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          <InputField
            label="Employees at Risk for Mental Health Issues"
            value={state.mentalHealthRiskPercentage}
            onChange={(value) => onChange('mentalHealthRiskPercentage', value)}
            type="slider"
            min={10}
            max={60}
            step={1}
            suffix="%"
          />
        </div>
      </div>

      {/* Intervention Options */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Intervention Options</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            className={`p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
              state.includeGLP1 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => onChange('includeGLP1', !state.includeGLP1)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                state.includeGLP1 ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
              }`}>
                {state.includeGLP1 && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <h4 className="font-semibold text-gray-900">Include GLP-1 Treatment</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Provide GLP-1 medications for high-risk cardiodiabetes employees
            </p>
            <div className="text-xs text-gray-500">
              • 40% cost reduction for treated population<br/>
              • ~$12,000 annual cost per person<br/>
              • Targets high-risk cardiodiabetes employees
            </div>
          </motion.div>

          <motion.div 
            className={`p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
              state.includeMentalHealth 
                ? 'border-purple-500 bg-purple-50' 
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => onChange('includeMentalHealth', !state.includeMentalHealth)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                state.includeMentalHealth ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
              }`}>
                {state.includeMentalHealth && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <h4 className="font-semibold text-gray-900">Include Mental Health Support</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">
              Enhanced mental health services and support programs
            </p>
            <div className="text-xs text-gray-500">
              • 20% cost reduction for treated population<br/>
              • ~$2,000 annual cost per person<br/>
              • Targets at-risk mental health employees
            </div>
          </motion.div>
        </div>
      </div>

      {/* Calculate Button */}
      <motion.div 
        className="flex justify-center pt-6"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <button
          onClick={onCalculate}
          disabled={isCalculating || !isCardioPercentageValid}
          className="button-primary flex items-center gap-3 text-lg px-12 py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCalculating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Calculating 10-Year Impact...
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Calculate 10-Year Impact
            </>
          )}
        </button>
      </motion.div>
    </div>
  )
}

export default EmployerInputSection
