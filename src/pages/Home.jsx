import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import Testimonials from '../components/Testimonials'
import FAQSection from '../components/FAQSection'
import Feedback from './Feedback'
import Partners from './Partners'
import RecognizedPartners from './RecognizedPartners'
import { FaWhatsapp } from "react-icons/fa";


const Home = () => {
  const healthInsuranceCompanies = [
    ,
    'Best Health Insurance Plans',
    'Family Health Insurance',
    'Critical Illness Insurance',
    'Top 10 Health Insurance Companies',
    'Senior Citizen Insurance',
    'Individual Health Insurance',
    'Group Health Insurance',
    'Health Insurance For Parents',
    'Women Health Insurance',
    'Health Insurance Calculator',
    'Claim Settlement Ratio',
    '1 Crore Health Insurance'
  ]

  const insurancePlans = [
    // Health Insurance Plans
    { 
      id: 1,
      category: "Health",
      name: "Health Insurance",
      icon: "🏥",
      color: "from-blue-500 to-blue-600",
      href: "/health-insurance"
    },
    { 
      id: 2,
      category: "Health",
      name: "Term Insurance",
      icon: "🛡️",
      color: "from-green-500 to-green-600",
      href: "/term-insurance"
    },
    { 
      id: 3,
      category: "Health",
      name: "Life Insurance",
      icon: "❤️",
      color: "from-red-500 to-red-600",
      href: "/life-insurance"
    },
    { 
      id: 4,
      category: "Health",
      name: "Family Health",
      icon: "👨‍👩‍👧‍👦",
      color: "from-purple-500 to-purple-600",
      href: "/family-health-insurance"
    },
    { 
      id: 5,
      category: "Health",
      name: "Individual Health",
      icon: "👤",
      color: "from-orange-500 to-orange-600",
      href: "/individual-health-insurance"
    },
    // Investment Plans
    { 
      id: 6,
      category: "Investment",
      name: "Investment Plans",
      icon: "📈",
      color: "from-indigo-500 to-indigo-600",
      href: "/investment-plans"
    },
    // Senior Citizen
    { 
      id: 7,
      category: "Senior",
      name: "Senior Citizen",
      icon: "👴",
      color: "from-teal-500 to-teal-600",
      href: "/senior-citizen-insurance"
    },
    // Critical Illness
    { 
      id: 8,
      category: "Critical",
      name: "Critical Illness",
      icon: "🏥",
      color: "from-pink-500 to-pink-600",
      href: "/critical-illness-insurance"
    },
    // Health Top up
    { 
      id: 9,
      category: "Health",
      name: "Health Top up",
      icon: "➕",
      color: "from-cyan-500 to-cyan-600",
      href: "/health-top-up"
    },
    // Maternity Health
    { 
      id: 10,
      category: "Health",
      name: "Maternity Health",
      icon: "🤰",
      color: "from-rose-500 to-rose-600",
      href: "/maternity-health-insurance"
    }
  ]

  return (
    <div className="min-h-screen">
      <HeroSection />
      
     

      {/* Our Services Section - Individual Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
              Comprehensive Insurance Services
            </h2>
          </motion.div>

          {/* Insurance Plans Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {insurancePlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <Link to={plan.href}>
                  <div className={`bg-gradient-to-br ${plan.color} rounded-2xl shadow-lg overflow-hidden relative`}>
                    {/* Card Content */}
                    <div className="p-6 text-center">
                      {/* Icon */}
                      <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-200">
                        {plan.icon}
                      </div>
                      
                      {/* Plan Name */}
                      <h3 className="text-sm font-semibold text-white mb-1">
                        {plan.name}
                      </h3>
                      
                      {/* Category Tag */}
                      <span className="inline-block px-2 py-1 bg-white/20 rounded-full text-xs text-white/90">
                        {plan.category}
                      </span>
                    </div>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
                  </div>

                  {/* Bottom Border Animation */}
                  <div className="h-0.5 w-0 group-hover:w-full bg-blue-600 transition-all duration-300 mt-1"></div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Quick Stats */}
          <motion.div 
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {[
              { number: '25+', label: 'Insurance Companies', icon: '🏢' },
              { number: '10K+', label: 'Happy Customers', icon: '😊' },
              { number: '4.5', label: 'Google Rating', icon: '⭐' },
              { number: '24/7', label: 'Customer Support', icon: '📞' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-center"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-lg font-bold text-gray-900">{stat.number}</div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose InsuraX.com?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: '🛡️',
                title: 'No Mis-selling',
                description: 'We provide transparent advice with no hidden terms'
              },
              {
                icon: '💰',
                title: 'Best Price Guarantee',
                description: 'Get the most competitive rates from top insurers'
              },
              {
                icon: '👨‍💼',
                title: 'Expert Support',
                description: 'Dedicated experts to guide you through the process'
              },
              {
                icon: '⭐',
                title: 'Trusted by Millions',
                description: '2.5M+ customers trust us for their insurance needs'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-all duration-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <RecognizedPartners/>
      <Testimonials />
      <Feedback/>
      <Partners/>
     

      {/* CTA Section */}
<section className="relative py-16 overflow-hidden" style={{ backgroundColor: '#04316C' }}>
  {/* Texture Overlays */}
  <div className="absolute inset-0 opacity-10">
    {/* Dot Pattern */}
    <div className="absolute inset-0" 
      style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 1px)`,
        backgroundSize: '24px 24px'
      }}
    />
    
    {/* Wave Pattern */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg className="w-full h-16 text-white opacity-20" preserveAspectRatio="none" viewBox="0 0 1440 80" fill="currentColor">
        <path d="M0,40 C240,20 480,60 720,40 C960,20 1200,20 1440,40 L1440,80 L0,80 Z" />
      </svg>
    </div>
    
    {/* Diagonal Lines */}
    <div className="absolute inset-0 opacity-5"
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, #FFFFFF 0px, #FFFFFF 1px, transparent 1px, transparent 12px)`
      }}
    />
  </div>

  {/* Light Floating Elements */}
  <div className="absolute top-5 left-10 w-16 h-16 bg-blue-300/10 rounded-full blur-xl" />
  <div className="absolute bottom-5 right-10 w-24 h-24 bg-blue-200/10 rounded-full blur-xl" />
  
  {/* Insurance Icons - Very Subtle */}
  <div className="absolute top-10 right-20 text-white/5 text-3xl">🛡️</div>
  <div className="absolute bottom-10 left-20 text-white/5 text-4xl">🏥</div>

  <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center"
    >
      {/* Main Heading */}
      <h2 className="text-3xl font-bold text-white mb-4">
        Ready to Find Your Perfect Insurance?
      </h2>
      
      {/* Subheading */}
      <p className="text-blue-200 text-lg mb-8">
        Compare plans from top providers and save up to 30% on your insurance premiums
      </p>
      
      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          to="/compare-plans" 
          className="group relative bg-white text-[#04316C] font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Compare Plans
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        </Link>

        <Link 
          to="/free-call" 
          className="group relative border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Book Free Call
          </span>
        </Link>
      </div>

      {/* Trust Indicators - Exactly as specified */}
     
    </motion.div>
  </div>

  {/* Bottom Glow */}
  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-900/30 to-transparent" />
</section>
      <FAQSection />
     <div className="fixed bottom-5 right-5 z-50">
  <a
    href="https://wa.me/1234567890"
    target="_blank"
    rel="noopener noreferrer"
    className="relative flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full shadow-lg hover:shadow-green-400/50 transition"
  >
    
    {/* Glow Ring */}
    <span className="absolute w-16 h-16 rounded-full bg-green-400 opacity-40 animate-ping"></span>

    {/* WhatsApp Icon */}
    <FaWhatsapp size={22} className="relative z-10" />

  </a>
</div>
    </div>
  )
}

export default Home