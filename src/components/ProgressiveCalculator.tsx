import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building, ChevronRight, ChevronLeft, Check, TrendingDown, ArrowLeft, Menu, User, Users, Heart, FileText, BarChart3, Mountain } from 'lucide-react'
import { EmployerCalculatorState, EmployerCalculationResults, CostProjection, CalculatorStep } from '../types/calculator'
import { calculateEmployerImpact } from '../utils/calculationLogic'
import EmployeeCountStep from './steps/EmployeeCountStep'
import CardiodiabesityInfoStep from './steps/CardiodiabesityInfoStep'
import CardioRiskStep from './steps/CardioRiskStep'
import InterventionStep from './steps/InterventionStep'
import CalculationStep from './steps/CalculationStep'
import ResultsStep from './steps/ResultsStep'
import BusinessIllustration from './BusinessIllustration'

const ProgressiveCalculator: React.FC = () => {
  const [calculatorState, setCalculatorState] = useState<EmployerCalculatorState>({
    totalEmployees: 750, // Default to 500-999 employees range
    highRiskCardioPercentage: 35, // US national average
    mediumRiskCardioPercentage: 0,
    lowRiskCardioPercentage: 65,
    includeGLP1: false,
    includeMentalHealth: false,
    currentStep: 1,
    completedSteps: []
  })

  const [results, setResults] = useState<EmployerCalculationResults | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const steps: CalculatorStep[] = [
    { id: 1, title: "Company Size", description: "How many employees do you have?", isComplete: false, isActive: false },
    { id: 2, title: "About Cardiodiabesity", description: "Learn about the health condition", isComplete: false, isActive: false },
    { id: 3, title: "Health Profile", description: "Assess your employee population", isComplete: false, isActive: false },
    { id: 4, title: "Interventions", description: "Explore available interventions", isComplete: false, isActive: false },
    { id: 5, title: "Results", description: "View your impact analysis", isComplete: false, isActive: false }
  ]

  // Update step completion status
  const updatedSteps = steps.map(step => ({
    ...step,
    isComplete: calculatorState.completedSteps.includes(step.id),
    isActive: step.id === calculatorState.currentStep
  }))

  const canProceedFromStep = (stepId: number): boolean => {
    switch (stepId) {
      case 1: return calculatorState.totalEmployees >= 50
      case 2: return true // Informational step, always can proceed
      case 3: {
        const total = calculatorState.highRiskCardioPercentage + 
                     calculatorState.mediumRiskCardioPercentage + 
                     calculatorState.lowRiskCardioPercentage
        return Math.abs(total - 100) < 1
      }
      case 4: return true // Informational step, always can proceed
      case 5: return results !== null
      default: return true
    }
  }

  const handleNextStep = () => {
    if (canProceedFromStep(calculatorState.currentStep)) {
      const newCompletedSteps = [...calculatorState.completedSteps]
      if (!newCompletedSteps.includes(calculatorState.currentStep)) {
        newCompletedSteps.push(calculatorState.currentStep)
      }
      
      setCalculatorState(prev => ({
        ...prev,
        currentStep: Math.min(prev.currentStep + 1, 5),
        completedSteps: newCompletedSteps
      }))
    }
  }

  const handlePreviousStep = () => {
    setCalculatorState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1)
    }))
  }

  const handleStepClick = (stepId: number) => {
    // Only allow clicking on completed steps or the next step
    if (calculatorState.completedSteps.includes(stepId) || stepId === calculatorState.currentStep) {
      setCalculatorState(prev => ({
        ...prev,
        currentStep: stepId
      }))
    }
  }

  const handleInputChange = (field: keyof EmployerCalculatorState, value: any) => {
    setCalculatorState(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const performCalculation = async () => {
    setIsCalculating(true)
    
    try {
      // Brief calculation delay for smooth UX
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Use the current calculator state (don't force interventions to be enabled)
      const calculationResults = calculateEmployerImpact(calculatorState)
      
      console.log('Calculation completed:', calculationResults)
      setResults(calculationResults)
      setIsCalculating(false)
      
      // Advance to results step without changing intervention selections
      setCalculatorState(prev => ({
        ...prev,
        currentStep: 5,
        completedSteps: [...prev.completedSteps, 4]
      }))
    } catch (error) {
      console.error('Calculation error:', error)
      setIsCalculating(false)
    }
  }

  const renderCurrentStep = () => {
    switch (calculatorState.currentStep) {
      case 1:
        return <EmployeeCountStep state={calculatorState} onChange={handleInputChange} />
      case 2:
        return <CardiodiabesityInfoStep />
      case 3:
        return <CardioRiskStep state={calculatorState} onChange={handleInputChange} />
      case 4:
        return <InterventionStep 
          state={calculatorState} 
          onChange={handleInputChange}
          onCalculate={performCalculation}
          isCalculating={isCalculating}
        />
      case 5:
        return results ? <ResultsStep results={results} initialState={calculatorState} /> : (
          <div className="text-center py-20">
            <div className="text-lg font-semibold text-gray-900 mb-2">Loading Results...</div>
            <div className="text-gray-600">Please wait while we generate your analysis</div>
          </div>
        )
      default:
        return null
    }
  }

      const sideNavItems = [
        { iconPath: "/Assets/Icons/Meet Chris.svg", title: "Meet Chris", time: "00:00", isActive: false },
        { iconPath: "/Assets/Icons/Consent.svg", title: "Consent Builds Trust", time: "00:32", isActive: false },
        { iconPath: "/Assets/Icons/Care.svg", title: "Care Built Around You", time: "00:56", isActive: false },
        { iconPath: "/Assets/Icons/Cost.svg", title: "Cost Made Clear", time: "1:24", isActive: false },
        { iconPath: "/Assets/Icons/Real Life.svg", title: "Care for Real Life", time: "1:58", isActive: false },
        { iconPath: "/Assets/Icons/Real Life-1.svg", title: "Your Clinical Population", time: "", isActive: true }
      ]

      return (
        <div className="px-8 w-full mx-auto">
          {/* Viewport-Fitted Container */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="liquid-glass-effect rounded-3xl overflow-hidden h-[90vh] flex flex-col"
          >

            {/* Full Width Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/20 flex-shrink-0">
              <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              
              <h2 className="text-xl font-semibold text-center flex-1" style={{ color: '#F8F8F8' }}>Your Clinical Population</h2>
              
              <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                <Mountain className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Content Area with Side Navigation */}
            <div className="flex flex-1 overflow-hidden">
              {/* Side Navigation */}
              <div className="w-80 border-r border-white/20 flex flex-col">
                {/* Chapters Header */}
                <div className="px-6 py-4 border-b border-white/20">
                  <h3 className="font-medium text-lg" style={{ color: '#F8F8F8' }}>Chapters</h3>
                </div>
                
                {/* Navigation Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {sideNavItems.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                          item.isActive 
                            ? 'bg-blue-600' 
                            : 'hover:bg-white/10'
                        }`}
                        style={{
                          color: item.isActive ? '#ffffff' : '#F8F8F8'
                        }}
                      >
                        <div className="w-8 h-8 flex items-center justify-center">
                          <img 
                            src={item.iconPath} 
                            alt={item.title}
                            className={`w-5 h-5 ${item.isActive ? 'icon-active' : 'icon-inactive'}`}
                          />
                        </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.title}</div>
                        {item.time && <div className="text-xs opacity-75">{item.time}</div>}
                      </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col">

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto scrollbar-hide">
          {calculatorState.currentStep === 5 ? (
            // Results page - full width
            <div className="px-6 py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={calculatorState.currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderCurrentStep()}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            // Steps 1-4 - centered content only
            <div className="px-6 py-6 flex items-center justify-center h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={calculatorState.currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`w-full ${calculatorState.currentStep === 4 ? 'max-w-6xl' : calculatorState.currentStep === 1 ? 'max-w-2xl' : calculatorState.currentStep === 2 ? 'max-w-[900px]' : 'max-w-2xl'}`}
                >
                  {renderCurrentStep()}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>

              {/* Fixed Navigation Footer */}
              <div className="flex-shrink-0 border-t border-white/20">
                {/* Progress Bar */}
                <div className="w-full bg-white/20 h-1">
                  <motion.div
                    className="bg-white h-1"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: `${(calculatorState.currentStep / steps.length) * 100}%` 
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                
                {/* Navigation Buttons */}
                <div className="flex justify-between items-center px-6 py-4">
                  {calculatorState.currentStep > 1 ? (
                    <button
                      onClick={handlePreviousStep}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-white/20 text-white hover:bg-white/30"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {calculatorState.currentStep < 4 && (
                    <button
                      onClick={handleNextStep}
                      disabled={!canProceedFromStep(calculatorState.currentStep)}
                      className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                        canProceedFromStep(calculatorState.currentStep)
                          ? 'bg-white text-gray-900 hover:bg-gray-100'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      Next Step
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}

                  {calculatorState.currentStep === 4 && (
                    <button
                      onClick={performCalculation}
                      disabled={isCalculating}
                      className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                        isCalculating
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-white text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {isCalculating ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full"
                          />
                          Loading Simulator...
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          Start Cost Simulator
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      )
}

export default ProgressiveCalculator
