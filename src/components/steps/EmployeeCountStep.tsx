import React from 'react'
import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import { EmployerCalculatorState } from '../../types/calculator'

interface EmployeeCountStepProps {
  state: EmployerCalculatorState
  onChange: (field: keyof EmployerCalculatorState, value: any) => void
}

const EmployeeCountStep: React.FC<EmployeeCountStepProps> = ({ state, onChange }) => {
  const companySizes = [
    { 
      id: 'small',
      title: 'Small', 
      subtitle: '50–99 employees', 
      value: 75, 
      treeImage: '/Assets/Trees/Small.png'
    },
    { 
      id: 'medium',
      title: 'Medium', 
      subtitle: '100–499 employees', 
      value: 300, 
      treeImage: '/Assets/Trees/Medium.png'
    },
    { 
      id: 'large',
      title: 'Large', 
      subtitle: '500–4,999 employees', 
      value: 2500, 
      treeImage: '/Assets/Trees/Large.png'
    },
    { 
      id: 'enterprise',
      title: 'Enterprise', 
      subtitle: '5,000+ employees', 
      value: 7500, 
      treeImage: '/Assets/Trees/Enterprise.png'
    }
  ]

  const handleSizeSelection = (selectedSize: typeof companySizes[0]) => {
    onChange('totalEmployees', selectedSize.value)
    // Store company size info for later use
    localStorage.setItem('companySize', selectedSize.title)
    localStorage.setItem('companyName', `${selectedSize.title} Company`)
  }

  return (
    <div className="space-y-8 max-w-7xl w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
          Tell us about your organization
        </h3>
        <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mx-auto">
          Select your company size to get accurate healthcare cost projections tailored to your workforce.
        </p>
      </motion.div>

      {/* Company Size Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-6 w-full justify-center items-center"
      >
        {companySizes.map((size, index) => {
          const isSelected = state.totalEmployees === size.value
          
          return (
            <motion.div
              key={size.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`relative cursor-pointer rounded-xl border-2 transition-all duration-200 w-[400px] ${
                isSelected 
                  ? 'border-blue-400 bg-blue-500/20 backdrop-blur-sm' 
                  : 'border-white/20 bg-white/10 backdrop-blur-sm hover:border-white/40 hover:bg-white/15'
              }`}
              onClick={() => handleSizeSelection(size)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="px-12 py-6 flex items-center justify-center h-full">
                <div className="text-center">
                  <div className={`inline-flex p-3 rounded-xl mb-4 ${
                    isSelected ? 'bg-blue-500/30' : 'bg-white/10'
                  }`}>
                    <img 
                      src={size.treeImage} 
                      alt={`${size.title} tree`}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{size.title}</h4>
                  <p className="text-gray-300 text-xs whitespace-nowrap">{size.subtitle}</p>
                </div>
                
                {/* Selection indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                  >
                    <Users className="w-3 h-3 text-white" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}

export default EmployeeCountStep
