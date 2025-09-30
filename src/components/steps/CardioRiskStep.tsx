import React from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { EmployerCalculatorState } from '../../types/calculator'
import InputField from '../InputField'

interface CardioRiskStepProps {
  state: EmployerCalculatorState
  onChange: (field: keyof EmployerCalculatorState, value: any) => void
}

const CardioRiskStep: React.FC<CardioRiskStepProps> = ({ state, onChange }) => {
  const nationalAverage = 35 // US national average for cardiodiabesity risk
  
  // Simplified: only track high-risk percentage, rest are automatically low-risk
  const highRiskCount = Math.round(state.totalEmployees * (state.highRiskCardioPercentage / 100))

  const handleHighRiskChange = (newValue: number) => {
    const clampedValue = Math.min(Math.max(newValue, 0), 100)
    
    // Update high risk percentage
    onChange('highRiskCardioPercentage', clampedValue)
    
    // Set medium and low risk to make up the remainder (simplified to just low risk)
    onChange('mediumRiskCardioPercentage', 0)
    onChange('lowRiskCardioPercentage', 100 - clampedValue)
  }

  return (
    <div className="space-y-8 max-w-md">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-left"
      >
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
          Employee Health Profile
        </h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          What percentage of your employees could benefit from health support for cardiodiabesity?
        </p>
      </motion.div>

      {/* Employee Health Slider */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full"
      >
        <div className="space-y-4">
          {/* Label and Value Above Slider */}
          <div className="flex justify-between items-baseline">
            <span className="text-sm font-medium text-gray-200">
              Employees at Risk
            </span>
            <span className="text-lg text-white">
              <span className="font-bold">{state.highRiskCardioPercentage}%</span> ({highRiskCount.toLocaleString()} employees)
            </span>
          </div>
          
          {/* Slider */}
          <div className="relative">
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={state.highRiskCardioPercentage}
              onChange={(e) => handleHighRiskChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${state.highRiskCardioPercentage}%, #e5e7eb ${state.highRiskCardioPercentage}%, #e5e7eb 100%)`
              }}
              title=""
            />
          </div>
          
          {/* Min/Max Values Below Slider */}
          <div className="flex justify-between text-sm text-white mt-4">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </motion.div>

      {/* National Average Comparison Tile */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              state.highRiskCardioPercentage === nationalAverage 
                ? 'bg-blue-500/20' 
                : state.highRiskCardioPercentage > nationalAverage 
                ? 'bg-red-500/20' 
                : 'bg-green-500/20'
            }`}>
              <Heart className={`w-5 h-5 ${
                state.highRiskCardioPercentage === nationalAverage 
                  ? 'text-blue-300' 
                  : state.highRiskCardioPercentage > nationalAverage 
                  ? 'text-red-300' 
                  : 'text-green-300'
              }`} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {state.highRiskCardioPercentage === nationalAverage 
                  ? 'At National Average' 
                  : state.highRiskCardioPercentage > nationalAverage 
                  ? 'Above National Average' 
                  : 'Below National Average'}
              </h4>
              <p className="text-xs text-gray-300">US average: {nationalAverage}%</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-lg font-bold ${
              state.highRiskCardioPercentage === nationalAverage 
                ? 'text-blue-300' 
                : state.highRiskCardioPercentage > nationalAverage 
                ? 'text-red-300' 
                : 'text-green-300'
            }`}>
              {state.highRiskCardioPercentage > nationalAverage 
                ? `+${state.highRiskCardioPercentage - nationalAverage}%` 
                : state.highRiskCardioPercentage < nationalAverage 
                ? `${state.highRiskCardioPercentage - nationalAverage}%` 
                : '0%'}
            </div>
            <div className="text-xs text-gray-400">
              {state.highRiskCardioPercentage === nationalAverage 
                ? 'difference' 
                : state.highRiskCardioPercentage > nationalAverage 
                ? 'higher' 
                : 'lower'}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default CardioRiskStep