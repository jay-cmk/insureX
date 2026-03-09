import React, { useState } from 'react'
import { motion } from 'framer-motion'
import InsuranceCard from '../components/InsuranceCard'
import PlanFilters from '../components/PlanFilters'
import insuranceData from '../data/insurancePlans.json'

const CarInsurance = () => {
  const [filteredPlans, setFilteredPlans] = useState(insuranceData.carInsurance)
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
            Car Insurance Plans
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Protect your vehicle with comprehensive car insurance coverage. 
            Compare plans from top providers and drive with confidence.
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
              title: 'Comprehensive Coverage',
              description: 'Protection against accidents, theft, and natural calamities',
              icon: '🛡️',
              color: 'blue'
            },
            {
              title: 'Third Party Liability',
              description: 'Coverage for damages to third parties',
              icon: '⚖️',
              color: 'green'
            },
            {
              title: 'Cashless Repairs',
              description: 'Network garages for hassle-free claims',
              icon: '🔧',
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
            plans={insuranceData.carInsurance}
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
            Why Choose Comprehensive Car Insurance?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Own Damage Coverage</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Accidental damage repairs</li>
                <li>• Theft protection</li>
                <li>• Natural calamity coverage</li>
                <li>• Fire and explosion protection</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Additional Benefits</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• 24/7 roadside assistance</li>
                <li>• No Claim Bonus (NCB)</li>
                <li>• Personal accident cover</li>
                <li>• Zero depreciation option</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CarInsurance