import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { EmployerCalculationResults } from '../types/calculator'

interface CostComparisonChartProps {
  results: EmployerCalculationResults
  includeGLP1?: boolean
  includeMentalHealth?: boolean
}

const CostComparisonChart: React.FC<CostComparisonChartProps> = ({ results, includeGLP1 = false, includeMentalHealth = false }) => {
  // Add safety check
  if (!results || !results.projectionYears || results.projectionYears.length === 0) {
    return (
      <div className="glass-effect rounded-3xl p-8">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900 mb-2">Loading Chart...</div>
          <div className="text-gray-600">Preparing your cost comparison visualization</div>
        </div>
      </div>
    )
  }
  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`
    }
    return `$${value.toLocaleString()}`
  }

  const formatTooltipCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  // Prepare chart data with all intervention options
  const chartData = results.projectionYears.map(yearData => ({
    year: `Year ${yearData.year}`,
    'Without Interventions': yearData.withoutIntervention,
    'GLP-1 Only': yearData.withGLP1,
    'Mental Health Only': yearData.withMentalHealth,
    'Combined Interventions': yearData.withBothInterventions,
    savings: yearData.withoutIntervention - yearData.withBothInterventions
  }))
  
  console.log('Chart data prepared:', chartData)

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Calculate savings if we have baseline data
      const baselineValue = payload.find((p: any) => p.dataKey === 'Without Interventions')?.value
      const savings = baselineValue ? payload
        .filter((p: any) => p.dataKey !== 'Without Interventions')
        .map((p: any) => ({ 
          name: p.dataKey, 
          savings: baselineValue - p.value,
          color: p.color 
        })) : []

      return (
            <div className="bg-black/70 backdrop-blur-xl border border-white/30 rounded-2xl p-4 shadow-xl max-w-xs">
          <div className="text-center mb-3">
            <h4 className="font-bold text-white text-lg">{label}</h4>
          </div>
          
          <div className="space-y-2">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm font-medium text-white">
                    {entry.dataKey.replace(' Only', '')}:
                  </span>
                </div>
                <span className="text-sm font-bold text-white">
                  {formatTooltipCurrency(entry.value)}
                </span>
              </div>
            ))}
          </div>

          {savings.length > 0 && (
            <div className="mt-3 pt-3 border-t border-white/20">
              <div className="text-center">
                <p className="text-xs text-gray-300 mb-1">Annual Savings vs Baseline:</p>
                {savings.map((saving: any, index: number) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-xs text-gray-300">
                      {saving.name.replace(' Only', '')}:
                    </span>
                    <span className="text-sm font-bold text-green-300">
                      {formatTooltipCurrency(saving.savings)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">10-Year Cost Comparison</h3>
        <p className="text-gray-200">
          Annual healthcare costs with and without interventions over 10 years
        </p>
      </div>

      <div className="h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
            <XAxis 
              dataKey="year" 
              stroke="#ffffff"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#ffffff' }}
            />
            <YAxis 
              stroke="#ffffff"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatCurrency}
              tick={{ fill: '#ffffff' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{
                paddingTop: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}
            />
            {/* Always show baseline */}
            <Line 
              type="monotone" 
              dataKey="Without Interventions" 
              stroke="#f87171" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 8, stroke: '#f87171', strokeWidth: 2, fill: '#ffffff' }}
            />
            
            {/* Show individual intervention lines when selected */}
            {includeGLP1 && (
              <Line 
                type="monotone" 
                dataKey="GLP-1 Only" 
                stroke="#fbbf24" 
                strokeWidth={includeGLP1 && includeMentalHealth ? 2 : 3}
                strokeDasharray={includeGLP1 && includeMentalHealth ? "5 5" : "0"}
                dot={false}
                activeDot={{ r: includeGLP1 && includeMentalHealth ? 6 : 8, stroke: '#fbbf24', strokeWidth: 2, fill: '#ffffff' }}
              />
            )}
            
            {includeMentalHealth && (
              <Line 
                type="monotone" 
                dataKey="Mental Health Only" 
                stroke="#d8b4fe" 
                strokeWidth={includeGLP1 && includeMentalHealth ? 2 : 3}
                strokeDasharray={includeGLP1 && includeMentalHealth ? "5 5" : "0"}
                dot={false}
                activeDot={{ r: includeGLP1 && includeMentalHealth ? 6 : 8, stroke: '#d8b4fe', strokeWidth: 2, fill: '#ffffff' }}
              />
            )}
            
            {/* Show combined line only when both interventions are selected */}
            {includeGLP1 && includeMentalHealth && (
              <Line 
                type="monotone" 
                dataKey="Combined Interventions" 
                stroke="#4ade80" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 8, stroke: '#4ade80', strokeWidth: 2, fill: '#ffffff' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>


    </motion.div>
  )
}

export default CostComparisonChart
