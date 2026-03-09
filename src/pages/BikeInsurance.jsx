import React, { useState } from 'react'
import { motion } from 'framer-motion'
import InsuranceCard from '../components/InsuranceCard'
import PlanFilters from '../components/PlanFilters'
import insuranceData from '../data/insurancePlans.json'

const BikeInsurance = () => {
  const [filteredPlans, setFilteredPlans] = useState(insuranceData.bikeInsurance)
  const [selectedPlans, setSelectedPlans] = useState([])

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
            Bike Insurance Plans
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Protect your two-wheeler with comprehensive insurance coverage. 
            Compare affordable plans from top providers and ride with peace of mind.
          </p>
        </motion.div>

        {/* Quick Info Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {[
            {
              title: 'Third Party Coverage',
              description: 'Mandatory coverage for third-party liabilities',
              icon: '⚖️',
              color: 'blue'
            },
            {
              title: 'Comprehensive Protection',
              description: 'Covers own damage, theft, and accidents',
              icon: '🛡️',
              color: 'green'
            },
            {
              title: 'Affordable Premiums',
              description: 'Budget-friendly plans starting from ₹2,000/year',
              icon: '💰',
              color: 'purple'
            }
          ].map((info, index) => (
            <motion.div
              key={info.title}
              className={`bg-${info.color}-50 border border-${info.color}-200 rounded-lg p-6 text-center`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className={`text-3xl text-${info.color}-600 mb-4`}>{info.icon}</div>
              <h3 className={`font-semibold text-${info.color}-900 mb-2`}>{info.title}</h3>
              <p className={`text-sm text-${info.color}-700`}>{info.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <PlanFilters 
            plans={insuranceData.bikeInsurance}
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
          transition={{ duration: 0.5, delay: 0.4 }}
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

        {/* Additional Info */}
        <motion.div 
          className="mt-12 bg-gray-50 rounded-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
            Two-Wheeler Insurance Benefits
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Third Party Insurance</h4>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Mandatory by law
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Covers injury/death to third parties
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Property damage coverage
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Affordable premiums
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Comprehensive Insurance</h4>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Own damage protection
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Theft and accident coverage
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  Personal accident cover
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                  No Claim Bonus benefits
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 text-center">
              💡 <strong>Tip:</strong> Comprehensive insurance provides better protection 
              and is recommended for new bikes and expensive two-wheelers.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default BikeInsurance