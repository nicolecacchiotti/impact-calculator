import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Brain, Activity, TrendingUp, Users, Zap } from 'lucide-react'

const CardiodiabesityInfoStep: React.FC = () => {
  return (
    <div className="space-y-8 max-w-[900px] w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-left"
      >
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
          Understanding Cardiodiabesity
        </h3>
        <p className="text-gray-200 text-lg leading-relaxed">
          A health condition driving up healthcare costs across organizations.
        </p>
      </motion.div>

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
        {/* What is it Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20"
        >
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">What is it?</h4>
          </div>
          
          <p className="text-gray-200 mb-4">
            Combines heart disease and diabetes risk factors.
          </p>
          
          <div className="space-y-2">
            <h5 className="font-medium text-white text-sm">Common risks:</h5>
            <ul className="text-sm text-gray-200 space-y-1">
              <li>• Diabetes</li>
              <li>• High blood pressure</li>
              <li>• Obesity</li>
              <li>• High cholesterol</li>
            </ul>
          </div>
        </motion.div>

        {/* Business Impact Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20"
        >
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-3">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">Business impact</h4>
          </div>
          
          <div className="space-y-3">
            <p className="text-gray-200 mb-4">
              Significant financial and operational impacts on your organization.
            </p>
            
            <div>
              <h5 className="font-medium text-white text-sm mb-2">Costs:</h5>
              <ul className="text-sm text-gray-200 space-y-1">
                <li>• 2-3x higher healthcare costs</li>
                <li>• Higher insurance premiums</li>
              </ul>
            </div>

            <div>
              <h5 className="font-medium text-white text-sm mb-2">Operations:</h5>
              <ul className="text-sm text-gray-200 space-y-1">
                <li>• 40% more sick days</li>
                <li>• Reduced productivity</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CardiodiabesityInfoStep
