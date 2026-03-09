import React, { useState } from 'react'
import { motion } from 'framer-motion'

const RecognizedPartners = () => {
  const certificates = [
    {
      url: "https://cdn.InsuraX.com/images/care-health-insurance-certificate.webp",
      name: "Care Health Insurance",
      alt: "Care Health Insurance Certificate"
    },
    {
      url: "https://cdn.InsuraX.com/images/manipal-health-insurance-certificate.webp",
      name: "Manipal Health Insurance",
      alt: "Manipal Health Insurance Certificate"
    },
    {
      url: "https://cdn.InsuraX.com/images/niva-bupa-health-insurance-certificate.webp",
      name: "Niva Bupa Health Insurance",
      alt: "Niva Bupa Health Insurance Certificate"
    },
    {
      url: "https://cdn.InsuraX.com/images/aditiya-birla-health-insurance-certificate.webp",
      name: "Aditya Birla Health Insurance",
      alt: "Aditya Birla Health Insurance Certificate"
    }
  ]

  // Custom image component with fallback
  const CertificateImage = ({ certificate, index }) => {
    const [imgError, setImgError] = useState(false)

    if (imgError) {
      return (
        <div className="w-32 h-32 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl">
          <div className="text-center">
            <div className="text-gray-400 text-4xl mb-2">📜</div>
            <div className="text-xs text-gray-500 font-medium">{certificate.name}</div>
          </div>
        </div>
      )
    }

    return (
      <div className="relative group">
        <img
          src={certificate.url}
          alt={certificate.alt}
          className="w-32 h-32 object-contain filter drop-shadow-lg hover:drop-shadow-2xl transition-all duration-300"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        
        {/* Subtle shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>
      </div>
    )
  }

  return (
    <section className="py-5 bg-gradient-to-b from-white via-orange-50/30 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with decorative elements */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Decorative line with icon */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-orange-400"></div>
            <span className="text-orange-500">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
              </svg>
            </span>
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-orange-400"></div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Recognized By{' '}
            <span className="relative">
              <span className="relative z-10 text-orange-500">Partners</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-orange-200/50 -z-0 rounded-full"></span>
            </span>
          </h2>
          
          <p className="text-gray-600 text-md max-w-2xl mx-auto">
            Proudly recognized by India's most trusted health insurance providers
          </p>
        </motion.div>

        {/* Certificates Grid - Larger images without cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {certificates.map((certificate, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              {/* Certificate Image - Larger size */}
              <div className="mb-4 relative">
                <CertificateImage certificate={certificate} index={index} />
                
               
              </div>

           
              
              
            </motion.div>
          ))}
        </div>

      

        {/* Floating particles for visual interest */}
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-orange-300/50 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-3 h-3 bg-blue-300/50 rounded-full animate-pulse animation-delay-700"></div>
      </div>
    </section>
  )
}

export default RecognizedPartners