import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Heart, Clock, BarChart3 } from 'lucide-react'
import { CalculationResults } from '../types/calculator'

interface ResultsDisplayProps {
  results: CalculationResults
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const breakdownItems = [
    { key: 'preventiveCare', label: 'Preventive Care', icon: Heart, color: 'bg-green-500' },
    { key: 'chronicConditions', label: 'Chronic Conditions', icon: TrendingUp, color: 'bg-blue-500' },
    { key: 'emergencyServices', label: 'Emergency Services', icon: Clock, color: 'bg-red-500' },
    { key: 'mentalHealth', label: 'Mental Health', icon: BarChart3, color: 'bg-purple-500' },
  ]

  return (
    <div className="space-y-8">
      {/* Main Results Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">Total Investment</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {formatCurrency(results.totalInvestment)}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">Estimated Savings</span>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {formatCurrency(results.estimatedSavings)}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">Health Impact Score</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {results.healthImpactScore}
            </span>
            <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getScoreColor(results.healthImpactScore)}`}>
              {results.healthImpactScore >= 80 ? 'Excellent' : 
               results.healthImpactScore >= 60 ? 'Good' : 'Needs Improvement'}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-effect rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-600">Coverage Period</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {results.yearsOfCoverage} years
          </div>
        </motion.div>
      </div>

      {/* Savings Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="glass-effect rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-primary-600" />
          Savings Breakdown
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {breakdownItems.map((item, index) => {
            const amount = results.breakdownData[item.key as keyof typeof results.breakdownData]
            const percentage = (amount / results.estimatedSavings) * 100
            
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-4 p-4 bg-white/50 rounded-2xl"
              >
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-gray-900">{item.label}</span>
                    <span className="text-sm text-gray-600">{percentage.toFixed(1)}%</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {formatCurrency(amount)}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <motion.div
                      className={`h-2 rounded-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* ROI Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="glass-effect rounded-3xl p-8 bg-gradient-to-r from-primary-50 to-accent-50"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Return on Investment</h3>
          <div className="text-4xl font-bold text-primary-600 mb-2">
            {((results.estimatedSavings / results.totalInvestment) * 100).toFixed(0)}%
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            For every dollar invested in your healthcare plan, you could potentially save{' '}
            <span className="font-semibold text-primary-600">
              ${(results.estimatedSavings / results.totalInvestment).toFixed(2)}
            </span>{' '}
            in healthcare costs over {results.yearsOfCoverage} years.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default ResultsDisplay
