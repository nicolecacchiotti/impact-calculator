import { EmployerCalculatorState, EmployerCalculationResults, CostProjection } from '../types/calculator'

export const calculateEmployerImpact = (calculatorState: EmployerCalculatorState): EmployerCalculationResults => {
  // Step 1: Determine the At-Risk Population (N)
  // N = Total Employees × At-Risk Percentage
  const atRiskEmployeesTotal = Math.round(calculatorState.totalEmployees * (calculatorState.highRiskCardioPercentage / 100))
  
  // For compatibility with existing UI, maintain these counts but they're not used in core calculation
  const highRiskCount = atRiskEmployeesTotal
  const mediumRiskCount = 0 // Simplified: all at-risk employees are considered high-risk
  const lowRiskCount = 0
  const mentalHealthCount = Math.round(atRiskEmployeesTotal * 0.30)

  // Cost data from Excel table - High-Risk Worker trajectories
  const costData = {
    // High-Risk Worker, No GLP-1 (baseline escalating costs)
    highRiskNoGLP1: { 
      year1: 14000, year2: 14840, year3: 15730, year4: 16674, year5: 17674, 
      year6: 18734, year7: 19858, year8: 21050, year9: 22313, year10: 23652 
    },
    // High-Risk Worker, GLP-1 Access (intervention costs)
    highRiskWithGLP1: { 
      year1: 14000, year2: 14840, year3: 15730, year4: 16674, year5: 25100, 
      year6: 22800, year7: 19900, year8: 16500, year9: 14100, year10: 11900 
    },
    // High-Risk Worker, Mental Health Only (estimated - moderate cost reduction)
    highRiskWithMentalHealth: {
      year1: 14000, year2: 14420, year3: 14850, year4: 15290, year5: 15740,
      year6: 16200, year7: 16670, year8: 17150, year9: 17640, year10: 18140
    },
    // High-Risk Worker, Combined Interventions (enhanced effectiveness)
    highRiskWithBoth: {
      year1: 14000, year2: 14420, year3: 14850, year4: 15290, year5: 22500,
      year6: 20200, year7: 17400, year8: 14100, year9: 11800, year10: 9500
    }
  }

  const projectionYears: CostProjection[] = []
  let totalWithoutIntervention = 0
  let totalWithInterventions = 0

  // Helper function to get exact year cost from the data
  const getYearCost = (costTrajectory: any, year: number) => {
    return costTrajectory[`year${year}`] || 0
  }

  // Step 2: Calculate Total Cost WITHOUT Interventions (Baseline)
  // Step 3: Calculate Total Cost WITH Interventions
  // Step 4: Calculate Total 10-Year Savings = TCW - TCI

  for (let year = 1; year <= 10; year++) {
    // Baseline cost per employee for this year (High-Risk Worker, No GLP-1)
    const baselineCostPerEmployee = getYearCost(costData.highRiskNoGLP1, year)
    
    // Individual intervention costs per employee
    const glp1CostPerEmployee = getYearCost(costData.highRiskWithGLP1, year)
    const mentalHealthCostPerEmployee = getYearCost(costData.highRiskWithMentalHealth, year)
    const combinedCostPerEmployee = getYearCost(costData.highRiskWithBoth, year)

    // Total costs for the at-risk population (N employees)
    const withoutIntervention = atRiskEmployeesTotal * baselineCostPerEmployee
    const withGLP1Only = atRiskEmployeesTotal * glp1CostPerEmployee
    const withMentalHealthOnly = atRiskEmployeesTotal * mentalHealthCostPerEmployee
    const withBothInterventions = atRiskEmployeesTotal * combinedCostPerEmployee

    // Determine the actual intervention scenario based on user selections
    let actualInterventionCost = withoutIntervention
    if (calculatorState.includeGLP1 && calculatorState.includeMentalHealth) {
      actualInterventionCost = withBothInterventions
    } else if (calculatorState.includeGLP1) {
      actualInterventionCost = withGLP1Only
    } else if (calculatorState.includeMentalHealth) {
      actualInterventionCost = withMentalHealthOnly
    }

    projectionYears.push({
      year,
      withoutIntervention,
      withGLP1: withGLP1Only,
      withMentalHealth: withMentalHealthOnly,
      withBothInterventions: actualInterventionCost
    })

    totalWithoutIntervention += withoutIntervention
    totalWithInterventions += actualInterventionCost
  }

  const totalSavings = totalWithoutIntervention - totalWithInterventions
  const roiPercentage = totalSavings > 0 ? ((totalSavings / (totalWithInterventions - totalSavings)) * 100) : 0

  // Debug logging for 0% at-risk scenario
  if (atRiskEmployeesTotal === 0) {
    console.log('🐛 DEBUG: 0% at-risk scenario detected');
    console.log('At-risk employees:', atRiskEmployeesTotal);
    console.log('Mental health count:', mentalHealthCount);
    console.log('Sample projection year 1:', projectionYears[0]);
    console.log('Total savings:', totalSavings);
  }

  return {
    totalEmployees: calculatorState.totalEmployees,
    projectionYears,
    totalCostWithoutIntervention: totalWithoutIntervention,
    totalCostWithInterventions: totalWithInterventions,
    totalSavings,
    roiPercentage: Math.max(0, roiPercentage),
    interventionCosts: {
      glp1Annual: calculatorState.includeGLP1 ? atRiskEmployeesTotal * 12000 : 0, // GLP-1 cost for at-risk population
      mentalHealthAnnual: calculatorState.includeMentalHealth ? mentalHealthCount * 1500 : 0,
      totalAnnual: (calculatorState.includeGLP1 ? atRiskEmployeesTotal * 12000 : 0) + 
                  (calculatorState.includeMentalHealth ? mentalHealthCount * 1500 : 0)
    },
    populationBreakdown: {
      highRiskCardio: highRiskCount,
      mediumRiskCardio: mediumRiskCount,
      lowRiskCardio: lowRiskCount,
      mentalHealthRisk: mentalHealthCount
    }
  }
}
