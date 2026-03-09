import React from 'react'
import { motion } from 'framer-motion'

const InsuranceCard = ({ plan, onCompare }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatCoverage = (amount) => {
    if (amount === 0) return 'Comprehensive Coverage'
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <motion.div
      className="card p-6 hover:shadow-xl"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
            <span className="text-primary-600 font-bold text-sm">
              {plan.company.split(' ').map(word => word[0]).join('')}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{plan.company}</h3>
            <p className="text-sm text-gray-500">{plan.type}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <span className="text-yellow-400">★</span>
          <span className="text-sm font-medium text-gray-900">{plan.rating}</span>
        </div>
      </div>

      <h4 className="text-lg font-bold text-gray-900 mb-2">{plan.planName}</h4>
      <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Premium</p>
          <p className="font-semibold text-gray-900">{formatCurrency(plan.premium)}/yr</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Coverage</p>
          <p className="font-semibold text-gray-900">{formatCoverage(plan.coverage)}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-900 mb-2">Key Features:</p>
        <ul className="space-y-1">
          {plan.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-center">
              <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
              {feature}
            </li>
          ))}
          {plan.features.length > 3 && (
            <li className="text-sm text-primary-600 font-medium">
              +{plan.features.length - 3} more features
            </li>
          )}
        </ul>
      </div>

      <div className="flex space-x-3">
        <motion.button
          className="btn-primary flex-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Details
        </motion.button>
        {onCompare && (
          <motion.button
            onClick={() => onCompare(plan)}
            className="btn-secondary px-4"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Compare
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

export default InsuranceCard