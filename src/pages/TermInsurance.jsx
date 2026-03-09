import React, { useState } from 'react'
import { motion } from 'framer-motion'
import InsuranceCard from '../components/InsuranceCard'
import PlanFilters from '../components/PlanFilters'
import PremiumCalculator from '../components/PremiumCalculator'
import insuranceData from '../data/insurancePlans.json'

const TermInsurance = () => {
  const [filteredPlans, setFilteredPlans] = useState(insuranceData.termInsurance)
  const [selectedPlans, setSelectedPlans] = useState([])
  const [showCalculator, setShowCalculator] = useState(false)

  const handleCompare = (plan) => {
    if (selectedPlans.some(p => p.id === plan.id)) {
      setSelectedPlans(selectedPlans.filter(p => p.id !== plan.id))
    } else if (selectedPlans.length < 4) {
      setSelectedPlans([...selectedPlans, plan])
    }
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
            Term Insurance Plans
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure your family's future with comprehensive term life insurance. 
            Compare plans from top providers and choose the best protection.
          </p>
        </motion.div>

        {/* Premium Calculator Toggle */}
        <motion.div 
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Estimate Your Premium
          </h3>
          <p className="text-blue-700 mb-4">
            Use our calculator to get an instant estimate of your term insurance premium
          </p>
          <button 
            onClick={() => setShowCalculator(!showCalculator)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            {showCalculator ? 'Hide Calculator' : 'Show Premium Calculator'}
          </button>
        </motion.div>

        {/* Premium Calculator */}
        {showCalculator && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <PremiumCalculator />
          </motion.div>
        )}

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <PlanFilters 
            plans={insuranceData.termInsurance}
            onFilter={setFilteredPlans}
          />
        </motion.div>

        {/* Comparison Bar */}
        {selectedPlans.length > 0 && (
          <motion.div 
            className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-primary-900">
                  Selected for Comparison ({selectedPlans.length}/4)
                </h3>
                <p className="text-sm text-primary-600">
                  Select up to 4 plans to compare features and prices
                </p>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setSelectedPlans([])}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
                <button className="btn-primary text-sm">
                  Compare Selected
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Plans Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {filteredPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <InsuranceCard 
                plan={plan} 
                onCompare={handleCompare}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredPlans.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No plans found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more options.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default TermInsurance