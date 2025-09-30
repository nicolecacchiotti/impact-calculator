import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Users } from 'lucide-react'

interface BusinessIllustrationProps {
  totalEmployees: number
}

const BusinessIllustration: React.FC<BusinessIllustrationProps> = ({ totalEmployees }) => {
  const [companyName, setCompanyName] = useState('')

  // Listen for company name changes from the input field
  useEffect(() => {
    const handleStorageChange = () => {
      const storedName = localStorage.getItem('companyName') || ''
      setCompanyName(storedName)
    }

    // Check initial value
    handleStorageChange()

    // Listen for changes
    window.addEventListener('storage', handleStorageChange)
    
    // Also check periodically for same-tab updates
    const interval = setInterval(handleStorageChange, 100)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  const getBusinessInfo = (employees: number) => {
    if (employees <= 99) {
      return {
        size: 'Small',
        description: 'Agile and personal',
        treeImage: '/Assets/Trees/Small.png'
      }
    }
    if (employees <= 499) {
      return {
        size: 'Medium',
        description: 'Structured and growing',
        treeImage: '/Assets/Trees/Medium.png'
      }
    }
    if (employees <= 999) {
      return {
        size: 'Large',
        description: 'Multiple departments',
        treeImage: '/Assets/Trees/Large.png'
      }
    }
    if (employees <= 4999) {
      return {
        size: 'Enterprise',
        description: 'Complex operations',
        treeImage: '/Assets/Trees/Enterprise.png'
      }
    }
    if (employees <= 9999) {
      return {
        size: 'Large Enterprise',
        description: 'Extensive operations',
        treeImage: '/Assets/Trees/Large Enterprise.png'
      }
    }
    return {
      size: 'Global',
      description: 'Global presence',
      treeImage: '/Assets/Trees/Global .png'
    }
  }

  const businessInfo = getBusinessInfo(totalEmployees)

  return (
    <div className="text-center p-8 max-w-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="space-y-6"
      >
        {/* Tree Illustration */}
        <div className="relative flex items-center justify-center mb-8">
          <motion.img
            key={businessInfo.size}
            src={businessInfo.treeImage}
            alt={`${businessInfo.size} business tree`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-32 h-32 object-contain"
            style={{
              mixBlendMode: 'multiply',
              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
            }}
          />
        </div>

        {/* Company Name */}
        <div>
          {companyName ? (
            <motion.h3 
              className="text-2xl font-bold text-white mb-2"
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {companyName}
            </motion.h3>
          ) : (
            <motion.h3 
              className="text-2xl font-bold text-white/60 mb-2"
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              Your Company
            </motion.h3>
          )}
        </div>

        {/* Business Type Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-white/60 text-sm"
        >
          {businessInfo.size}
        </motion.p>

        {/* Employee Count */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center space-x-2 text-white/60"
        >
          <Users className="w-4 h-4" />
          <span className="text-sm">{totalEmployees.toLocaleString()} employees</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default BusinessIllustration
