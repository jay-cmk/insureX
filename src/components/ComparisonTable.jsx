import React from 'react'
import { motion } from 'framer-motion'

const ComparisonTable = ({ plans }) => {
  const formatCurrency = (amount) => {
    if (amount === 0) return 'Comprehensive'
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const allFeatures = [...new Set(plans.flatMap(plan => plan.features))]

  const getFeatureValue = (plan, feature) => {
    return plan.features.includes(feature) ? '✓' : '✗'
  }

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 border-b border-gray-200">
                Features
              </th>
              {plans.map((plan, index) => (
                <th key={plan.id} className="px-6 py-4 text-center border-b border-gray-200">
                  <motion.div 
                    className="flex flex-col items-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="text-lg font-bold text-gray-900 mb-2">{plan.planName}</div>
                    <div className="text-sm text-gray-600">{plan.company}</div>
                  </motion.div>
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {/* Basic Information */}
            <tr className="bg-primary-50">
              <td colSpan={plans.length + 1} className="px-6 py-3 text-sm font-semibold text-primary-900">
                Basic Information
              </td>
            </tr>
            
            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b border-gray-200">
                Annual Premium
              </td>
              {plans.map((plan, index) => (
                <td key={plan.id} className="px-6 py-4 text-center text-sm text-gray-900 border-b border-gray-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="font-semibold"
                  >
                    {formatCurrency(plan.premium)}
                  </motion.div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b border-gray-200">
                Coverage Amount
              </td>
              {plans.map((plan, index) => (
                <td key={plan.id} className="px-6 py-4 text-center text-sm text-gray-900 border-b border-gray-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.1 }}
                    className="font-semibold"
                  >
                    {formatCurrency(plan.coverage)}
                  </motion.div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b border-gray-200">
                Insurance Type
              </td>
              {plans.map((plan, index) => (
                <td key={plan.id} className="px-6 py-4 text-center text-sm text-gray-900 border-b border-gray-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
                  >
                    {plan.type}
                  </motion.div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b border-gray-200">
                Rating
              </td>
              {plans.map((plan, index) => (
                <td key={plan.id} className="px-6 py-4 text-center text-sm text-gray-900 border-b border-gray-200">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.3 }}
                    className="flex items-center justify-center"
                  >
                    <span className="text-yellow-400 mr-1">★</span>
                    {plan.rating}
                  </motion.div>
                </td>
              ))}
            </tr>

            {/* Features */}
            <tr className="bg-primary-50">
              <td colSpan={plans.length + 1} className="px-6 py-3 text-sm font-semibold text-primary-900">
                Key Features
              </td>
            </tr>

            {allFeatures.map((feature, featureIndex) => (
              <tr key={feature}>
                <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-200">
                  {feature}
                </td>
                {plans.map((plan, planIndex) => (
                  <td key={plan.id} className="px-6 py-4 text-center border-b border-gray-200">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: planIndex * 0.05 + featureIndex * 0.02 
                      }}
                      className={`text-lg ${
                        getFeatureValue(plan, feature) === '✓' 
                          ? 'text-green-500' 
                          : 'text-red-400'
                      }`}
                    >
                      {getFeatureValue(plan, feature)}
                    </motion.div>
                  </td>
                ))}
              </tr>
            ))}

            {/* Action Buttons */}
            <tr>
              <td className="px-6 py-6 border-b border-gray-200"></td>
              {plans.map((plan, index) => (
                <td key={plan.id} className="px-6 py-6 text-center border-b border-gray-200">
                  <motion.button
                    className="btn-primary w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    Get Quote
                  </motion.button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="p-6 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Comparison Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className="bg-white p-4 rounded-lg shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-gray-900 mb-2">{plan.planName}</h4>
              <p className="text-sm text-gray-600 mb-2">{plan.company}</p>
              <p className="text-lg font-bold text-primary-600">
                {formatCurrency(plan.premium)}/year
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default ComparisonTable