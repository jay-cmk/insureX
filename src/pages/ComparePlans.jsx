import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ComparisonTable from '../components/ComparisonTable'
import InsuranceCard from '../components/InsuranceCard'
import insuranceData from '../data/insurancePlans.json'

const ComparePlans = () => {
  const [selectedPlans, setSelectedPlans] = useState([])
  const [showComparison, setShowComparison] = useState(false)

  const allPlans = [
    ...insuranceData.healthInsurance,
    ...insuranceData.termInsurance,
    ...insuranceData.carInsurance,
    ...insuranceData.bikeInsurance
  ]

  const handlePlanSelect = (plan) => {
    if (selectedPlans.some(p => p.id === plan.id)) {
      setSelectedPlans(selectedPlans.filter(p => p.id !== plan.id))
    } else if (selectedPlans.length < 4) {
      setSelectedPlans([...selectedPlans, plan])
    }
  }

  const clearSelection = () => {
    setSelectedPlans([])
    setShowComparison(false)
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Compare Insurance Plans
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select up to 4 insurance plans to compare features, prices, and benefits side-by-side.
            Make an informed decision with our comprehensive comparison tool.
          </p>
        </motion.div>

        {/* Selection Progress */}
        <motion.div 
          className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-primary-900 mb-2">
                Selected Plans ({selectedPlans.length}/4)
              </h3>
              <p className="text-sm text-primary-600">
                {selectedPlans.length > 0 
                  ? `Selected: ${selectedPlans.map(p => p.planName).join(', ')}`
                  : 'Select plans from below to start comparison'
                }
              </p>
            </div>
            
            <div className="flex space-x-3">
              {selectedPlans.length > 0 && (
                <button 
                  onClick={clearSelection}
                  className="px-4 py-2 text-sm text-primary-600 hover:text-primary-700 border border-primary-200 rounded-lg transition-colors duration-200"
                >
                  Clear All
                </button>
              )}
              
              {selectedPlans.length >= 2 && (
                <button 
                  onClick={() => setShowComparison(true)}
                  className="btn-primary text-sm"
                >
                  Compare Selected
                </button>
              )}
            </div>
          </div>

          {selectedPlans.length === 1 && (
            <p className="text-sm text-yellow-600 mt-3">
              Select at least one more plan to compare
            </p>
          )}
        </motion.div>

        {showComparison ? (
          /* Comparison Table View */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ComparisonTable plans={selectedPlans} />
            
            <div className="text-center mt-8">
              <button 
                onClick={() => setShowComparison(false)}
                className="btn-secondary"
              >
                Back to Selection
              </button>
            </div>
          </motion.div>
        ) : (
          /* Plan Selection View */
          <>
            {/* Quick Filter Tabs */}
            <motion.div 
              className="flex flex-wrap gap-2 mb-8 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {[
                { label: 'All Plans', count: allPlans.length },
                { label: 'Health Insurance', count: insuranceData.healthInsurance.length },
                { label: 'Term Insurance', count: insuranceData.termInsurance.length },
                { label: 'Car Insurance', count: insuranceData.carInsurance.length },
                { label: 'Bike Insurance', count: insuranceData.bikeInsurance.length }
              ].map((tab, index) => (
                <button
                  key={tab.label}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium transition-colors duration-200 hover:border-primary-300 hover:text-primary-600"
                >
                  {tab.label} 
                  <span className="ml-2 bg-gray-100 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* Plans Grid */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {allPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative"
                >
                  {/* Selection Checkbox */}
                  <div className="absolute top-4 right-4 z-10">
                    <input
                      type="checkbox"
                      checked={selectedPlans.some(p => p.id === plan.id)}
                      onChange={() => handlePlanSelect(plan)}
                      disabled={selectedPlans.length >= 4 && !selectedPlans.some(p => p.id === plan.id)}
                      className="h-5 w-5 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                    />
                  </div>

                  <InsuranceCard 
                    plan={plan} 
                    onCompare={handlePlanSelect}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Selection Help */}
            {selectedPlans.length === 0 && (
              <motion.div 
                className="text-center py-12 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="text-gray-400 text-6xl mb-4">📊</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Select Plans to Compare
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Choose 2-4 insurance plans from the list above to see a detailed comparison 
                  of features, prices, and benefits.
                </p>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default ComparePlans