import React from 'react'
import { motion } from 'framer-motion'
import { Play, Loader2 } from 'lucide-react'
import { CalculatorState } from '../types/calculator'
import InputField from './InputField'

interface InputSectionProps {
  state: CalculatorState
  onChange: (field: keyof CalculatorState, value: any) => void
  onCalculate: () => void
  isCalculating: boolean
}

const InputSection: React.FC<InputSectionProps> = ({
  state,
  onChange,
  onCalculate,
  isCalculating
}) => {
  return (
    <div className="space-y-8">
      {/* Age Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="Current Age"
          value={state.currentAge}
          onChange={(value) => onChange('currentAge', value)}
          type="slider"
          min={18}
          max={80}
          suffix="years"
        />
        <InputField
          label="Target Age"
          value={state.targetAge}
          onChange={(value) => onChange('targetAge', value)}
          type="slider"
          min={state.currentAge + 1}
          max={85}
          suffix="years"
        />
      </div>

      {/* Financial Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="Monthly Premium"
          value={state.monthlyPremium}
          onChange={(value) => onChange('monthlyPremium', value)}
          type="number"
          min={50}
          max={2000}
          step={25}
          prefix="$"
        />
        <InputField
          label="Annual Deductible"
          value={state.deductible}
          onChange={(value) => onChange('deductible', value)}
          type="number"
          min={0}
          max={10000}
          step={250}
          prefix="$"
        />
      </div>

      {/* Health Behavior Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField
          label="Preventive Care Usage"
          value={state.preventiveCareUsage}
          onChange={(value) => onChange('preventiveCareUsage', value)}
          type="select"
          options={[
            { value: 'never', label: 'Never' },
            { value: 'rarely', label: 'Rarely (Once every 2-3 years)' },
            { value: 'regular', label: 'Regular (Annual checkups)' },
            { value: 'frequent', label: 'Frequent (Multiple times per year)' }
          ]}
        />
        <InputField
          label="Health Risk Level"
          value={state.healthRiskLevel}
          onChange={(value) => onChange('healthRiskLevel', value)}
          type="select"
          options={[
            { value: 'low', label: 'Low Risk (Good health, active lifestyle)' },
            { value: 'medium', label: 'Medium Risk (Average health)' },
            { value: 'high', label: 'High Risk (Chronic conditions, family history)' }
          ]}
        />
      </div>

      {/* Calculate Button */}
      <motion.div 
        className="flex justify-center pt-6"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <button
          onClick={onCalculate}
          disabled={isCalculating}
          className="button-primary flex items-center gap-3 text-lg px-12 py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCalculating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Calculating Impact...
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Calculate Impact
            </>
          )}
        </button>
      </motion.div>
    </div>
  )
}

export default InputSection
