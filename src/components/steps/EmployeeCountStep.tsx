import React from 'react'
import { motion } from 'framer-motion'
import { EmployerCalculatorState } from '../../types/calculator'

interface EmployeeCountStepProps {
  state: EmployerCalculatorState
  onChange: (field: keyof EmployerCalculatorState, value: any) => void
}

const EmployeeCountStep: React.FC<EmployeeCountStepProps> = ({ state, onChange }) => {
  // Function to determine company size category and details
  const getCompanySizeInfo = (employeeCount: number) => {
    if (employeeCount < 50) {
      return {
        category: 'Startup',
        subtitle: '1-49 employees',
        treeImage: '/Assets/Trees/Small.png',
        description: 'Early stage startup'
      }
    } else if (employeeCount < 250) {
      return {
        category: 'Small',
        subtitle: '50-249 employees',
        treeImage: '/Assets/Trees/Small.png',
        description: 'Small business'
      }
    } else if (employeeCount < 1000) {
      return {
        category: 'Medium',
        subtitle: '250-999 employees',
        treeImage: '/Assets/Trees/Medium.png',
        description: 'Mid-size company'
      }
    } else if (employeeCount < 5000) {
      return {
        category: 'Large',
        subtitle: '1,000-4,999 employees',
        treeImage: '/Assets/Trees/Large.png',
        description: 'Large corporation'
      }
    } else {
      return {
        category: 'Enterprise',
        subtitle: '5,000+ employees',
        treeImage: '/Assets/Trees/Enterprise.png',
        description: 'Major enterprise'
      }
    }
  }

  const handleEmployeeCountChange = (newValue: number) => {
    const clampedValue = Math.min(Math.max(newValue, 0), 5000)
    onChange('totalEmployees', clampedValue)
    
    // Store company size info for later use
    const sizeInfo = getCompanySizeInfo(clampedValue)
    localStorage.setItem('companySize', sizeInfo.category)
    localStorage.setItem('companyName', `${sizeInfo.category} Company`)
  }

  const currentSizeInfo = getCompanySizeInfo(state.totalEmployees)
  const nationalAverage = 2500 // Example national average for comparison

  return (
    <div className="space-y-8 max-w-md">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-left"
      >
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
          Tell us about your organization
        </h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          How many employees work at your company?
        </p>
      </motion.div>

      {/* Employee Count Slider */}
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
              Company Size
            </span>
            <span className="text-lg text-white">
              <span className="font-bold">{state.totalEmployees.toLocaleString()}</span> employees
            </span>
          </div>
          
          {/* Slider */}
          <div className="relative">
            <input
              type="range"
              min={0}
              max={5000}
              step={25}
              value={state.totalEmployees}
              onChange={(e) => handleEmployeeCountChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(state.totalEmployees / 5000) * 100}%, #e5e7eb ${(state.totalEmployees / 5000) * 100}%, #e5e7eb 100%)`
              }}
              title=""
            />
          </div>
          
          {/* Min/Max Values Below Slider */}
          <div className="flex justify-between text-sm text-white mt-4">
            <span>0</span>
            <span>5,000+</span>
          </div>
        </div>
      </motion.div>

      {/* Company Size Category Display */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)' }}>
            <img 
              src={currentSizeInfo.treeImage} 
              alt={`${currentSizeInfo.category} company`}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold text-white mb-1">
              {currentSizeInfo.category}
            </h4>
            <p className="text-sm text-gray-300">{currentSizeInfo.subtitle}</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default EmployeeCountStep
