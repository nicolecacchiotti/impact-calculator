import React from 'react'
import { motion } from 'framer-motion'
import { InputFieldProps } from '../types/calculator'

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  type = 'number',
  options = [],
  min = 0,
  max = 100,
  step = 1,
  prefix = '',
  suffix = ''
}) => {
  const renderInput = () => {
    switch (type) {
      case 'slider':
        return (
          <div className="space-y-3">
                <div className="text-center">
                  <span className="text-2xl font-bold text-white">
                    {prefix}{value}{suffix}
                  </span>
                </div>
            <div className="space-y-2">
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #0284c7 0%, #0284c7 ${((Number(value) - min) / (max - min)) * 100}%, #e5e7eb ${((Number(value) - min) / (max - min)) * 100}%, #e5e7eb 100%)`
                }}
              />
                  <div className="flex justify-between text-sm text-gray-300">
                    <span>{min.toLocaleString()}</span>
                    <span>{max.toLocaleString()}</span>
                  </div>
            </div>
          </div>
        )
      
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )
      
      default:
        return (
          <div className="relative">
            {prefix && (
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                {prefix}
              </span>
            )}
            <input
              type="number"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => onChange(Number(e.target.value))}
              className={`w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 ${
                prefix ? 'pl-8' : ''
              } ${suffix ? 'pr-16' : ''}`}
            />
            {suffix && (
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                {suffix}
              </span>
            )}
          </div>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-3"
    >
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      {renderInput()}
    </motion.div>
  )
}

export default InputField
