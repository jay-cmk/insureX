import React, { useState } from 'react'
import { motion } from 'framer-motion'

const PremiumCalculator = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    smoking: 'no',
    coverageAmount: 1000000,
    policyTerm: 20,
    income: ''
  })

  const [calculatedPremium, setCalculatedPremium] = useState(null)

  const calculatePremium = () => {
    // Simple premium calculation logic (for demonstration only)
    const baseRate = 0.0005 // 0.05% of coverage amount
    let premium = formData.coverageAmount * baseRate

    // Age factor
    if (formData.age >= 18 && formData.age <= 25) premium *= 0.8
    else if (formData.age > 25 && formData.age <= 35) premium *= 1.0
    else if (formData.age > 35 && formData.age <= 45) premium *= 1.2
    else if (formData.age > 45 && formData.age <= 55) premium *= 1.5
    else if (formData.age > 55) premium *= 2.0

    // Gender factor
    if (formData.gender === 'female') premium *= 0.9

    // Smoking factor
    if (formData.smoking === 'yes') premium *= 1.5

    // Policy term factor
    premium = premium * (formData.policyTerm / 20)

    setCalculatedPremium(Math.round(premium))
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
        Term Insurance Premium Calculator
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age
          </label>
          <input
            type="number"
            min="18"
            max="65"
            value={formData.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            className="input-field"
            placeholder="Enter your age"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender
          </label>
          <select
            value={formData.gender}
            onChange={(e) => handleInputChange('gender', e.target.value)}
            className="input-field"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Smoking */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Do you smoke?
          </label>
          <select
            value={formData.smoking}
            onChange={(e) => handleInputChange('smoking', e.target.value)}
            className="input-field"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {/* Coverage Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Coverage Amount (₹)
          </label>
          <input
            type="range"
            min="500000"
            max="5000000"
            step="500000"
            value={formData.coverageAmount}
            onChange={(e) => handleInputChange('coverageAmount', e.target.value)}
            className="w-full"
          />
          <div className="text-sm text-gray-600 text-center mt-1">
            {formatCurrency(formData.coverageAmount)}
          </div>
        </div>

        {/* Policy Term */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Policy Term (Years)
          </label>
          <select
            value={formData.policyTerm}
            onChange={(e) => handleInputChange('policyTerm', e.target.value)}
            className="input-field"
          >
            <option value="10">10 Years</option>
            <option value="15">15 Years</option>
            <option value="20">20 Years</option>
            <option value="25">25 Years</option>
            <option value="30">30 Years</option>
          </select>
        </div>

        {/* Annual Income */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Income (₹)
          </label>
          <input
            type="number"
            value={formData.income}
            onChange={(e) => handleInputChange('income', e.target.value)}
            className="input-field"
            placeholder="Enter annual income"
          />
        </div>
      </div>

      <div className="text-center">
        <button 
          onClick={calculatePremium}
          className="btn-primary mb-6"
          disabled={!formData.age}
        >
          Calculate Premium
        </button>
      </div>

      {calculatedPremium && (
        <motion.div 
          className="bg-green-50 border border-green-200 rounded-lg p-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h4 className="text-lg font-semibold text-green-900 mb-2">
            Estimated Annual Premium
          </h4>
          <div className="text-3xl font-bold text-green-700 mb-2">
            {formatCurrency(calculatedPremium)}
          </div>
          <p className="text-sm text-green-600">
            Based on your inputs and standard rates
          </p>
        </motion.div>
      )}

      <div className="mt-6 text-xs text-gray-500 text-center">
        <p>⚠️ This is an estimate only. Actual premiums may vary based on medical underwriting.</p>
      </div>
    </motion.div>
  )
}

export default PremiumCalculator