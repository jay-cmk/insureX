import React, { useState } from 'react'
import { motion } from 'framer-motion'

const PlanFilters = ({ plans, onFilter }) => {
  const [filters, setFilters] = useState({
    minPremium: '',
    maxPremium: '',
    minCoverage: '',
    company: '',
    features: []
  })

  const companies = [...new Set(plans.map(plan => plan.company))]
  const allFeatures = [...new Set(plans.flatMap(plan => plan.features))]

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    applyFilters(newFilters)
  }

  const applyFilters = (currentFilters) => {
    let filtered = plans

    if (currentFilters.minPremium) {
      filtered = filtered.filter(plan => plan.premium >= parseInt(currentFilters.minPremium))
    }

    if (currentFilters.maxPremium) {
      filtered = filtered.filter(plan => plan.premium <= parseInt(currentFilters.maxPremium))
    }

    if (currentFilters.minCoverage && currentFilters.minCoverage > 0) {
      filtered = filtered.filter(plan => plan.coverage >= parseInt(currentFilters.minCoverage))
    }

    if (currentFilters.company) {
      filtered = filtered.filter(plan => plan.company === currentFilters.company)
    }

    if (currentFilters.features.length > 0) {
      filtered = filtered.filter(plan =>
        currentFilters.features.every(feature => plan.features.includes(feature))
      )
    }

    onFilter(filtered)
  }

  const handleFeatureToggle = (feature) => {
    const newFeatures = filters.features.includes(feature)
      ? filters.features.filter(f => f !== feature)
      : [...filters.features, feature]
    
    handleFilterChange('features', newFeatures)
  }

  const clearFilters = () => {
    const resetFilters = {
      minPremium: '',
      maxPremium: '',
      minCoverage: '',
      company: '',
      features: []
    }
    setFilters(resetFilters)
    onFilter(plans)
  }

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filter Plans</h3>
        <button 
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Premium Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Premium (₹)
          </label>
          <input
            type="number"
            placeholder="Min"
            value={filters.minPremium}
            onChange={(e) => handleFilterChange('minPremium', e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Premium (₹)
          </label>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPremium}
            onChange={(e) => handleFilterChange('maxPremium', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Coverage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Coverage (₹)
          </label>
          <input
            type="number"
            placeholder="Min coverage"
            value={filters.minCoverage}
            onChange={(e) => handleFilterChange('minCoverage', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Insurance Company
          </label>
          <select
            value={filters.company}
            onChange={(e) => handleFilterChange('company', e.target.value)}
            className="input-field"
          >
            <option value="">All Companies</option>
            {companies.map(company => (
              <option key={company} value={company}>{company}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Features */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Features
        </label>
        <div className="flex flex-wrap gap-2">
          {allFeatures.slice(0, 8).map(feature => (
            <button
              key={feature}
              onClick={() => handleFeatureToggle(feature)}
              className={`px-3 py-1 rounded-full text-sm transition-colors duration-200 ${
                filters.features.includes(feature)
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {feature}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default PlanFilters