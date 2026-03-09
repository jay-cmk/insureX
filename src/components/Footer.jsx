import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-[#04316C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-10">
          
          {/* Column 1: Company Info - 3 columns */}
          <motion.div 
            className="lg:col-span-3 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="mb-4">
              <h2 className="text-xl font-bold text-white mb-3">InsuraX.com</h2>
              <p className="text-blue-200 text-xs leading-relaxed">
                Get advice first, buy insurance later with us. India's most trusted insurance aggregator for over 11 years now.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-2 mb-6">
              <button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-medium text-xs transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 mx-auto lg:mx-0">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Book a free call
              </button>
              
              <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border border-white/30 px-5 py-2 rounded-lg font-medium text-xs transition-all duration-300 flex items-center justify-center gap-1.5 mx-auto lg:mx-0">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                WhatsApp Us
              </button>
            </div>

            {/* Contact Info */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-white/90">For Insurance Queries:</p>
              <p className="text-xs text-blue-200 flex items-center gap-1 flex-wrap justify-center lg:justify-start">
                <span className="text-orange-400">✉️</span>
                helpdesk@InsuraX.com 
                <span className="text-white/30 mx-1">|</span> 
                1800-4200-269
              </p>
            </div>
            
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold text-white/90">For Hiring:</p>
              <p className="text-xs text-blue-200 flex items-center gap-1 justify-center lg:justify-start">
                <span className="text-orange-400">✉️</span>
                hr@InsuraX.com
              </p>
            </div>
          </motion.div>

          {/* Column 2: Insurance - 2 columns */}
          <motion.div 
            className="lg:col-span-2 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-center lg:justify-start">
              <span className="w-1 h-4 bg-orange-500 rounded-full mr-2"></span>
              Insurance
            </h3>
            <ul className="space-y-2">
              <li><Link to="/health-insurance" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Health Insurance</Link></li>
              <li><Link to="/term-insurance" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Term Insurance</Link></li>
              <li><Link to="/life-insurance" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Life Insurance</Link></li>
              <li><Link to="/investment" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Investment</Link></li>
            </ul>
          </motion.div>

          {/* Column 3: Business Insurance - 2 columns */}
          <motion.div 
            className="lg:col-span-2 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-center lg:justify-start">
              <span className="w-1 h-4 bg-orange-500 rounded-full mr-2"></span>
              Business Insurance
            </h3>
            <ul className="space-y-2">
              <li><Link to="/loan-protection" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Loan Protection</Link></li>
              <li><Link to="/child-education" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Child Education Protection</Link></li>
              <li><Link to="/group-health" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Group Health Insurance</Link></li>
              <li><Link to="/directors-officer" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Directors & Officer Insurance</Link></li>
            </ul>
          </motion.div>

          {/* Column 4: Tools - 2 columns */}
          <motion.div 
            className="lg:col-span-2 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-center lg:justify-start">
              <span className="w-1 h-4 bg-orange-500 rounded-full mr-2"></span>
              Tools
            </h3>
            <ul className="space-y-2">
              <li><Link to="/network-hospitals" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Network Hospitals</Link></li>
              <li><Link to="/best-health-plans" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Best Health Insurance Plans</Link></li>
              <li><Link to="/health-companies" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Health Insurance Companies</Link></li>
              <li><Link to="/health-calculator" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Health Insurance Calculator</Link></li>
              <li><Link to="/life-companies" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Life Insurance Companies</Link></li>
              <li><Link to="/best-term-plans" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Best Term Insurance Plans</Link></li>
              <li><Link to="/mediclaim" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Mediclaim Policy</Link></li>
            </ul>
          </motion.div>

          {/* Column 5: Articles & Group Brand - 1 column */}
          <motion.div 
            className="lg:col-span-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-center lg:justify-start">
              <span className="w-1 h-4 bg-orange-500 rounded-full mr-2"></span>
              Articles
            </h3>
            <ul className="space-y-2 mb-6">
              <li><Link to="/articles/health" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Health insurance</Link></li>
              <li><Link to="/articles/term" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Term insurance</Link></li>
              <li><Link to="/articles/life" className="text-blue-200 hover:text-orange-400 text-xs transition-colors duration-200">Life insurance</Link></li>
            </ul>

            <h3 className="text-sm font-semibold text-white mb-3 flex items-center justify-center lg:justify-start">
              <span className="w-1 h-4 bg-orange-500 rounded-full mr-2"></span>
              Group Brand
            </h3>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20 inline-block mx-auto lg:mx-0">
              <div className="flex items-center justify-center">
                <span className="text-lg font-bold text-white">P</span>
                <span className="text-lg font-light text-orange-400 mx-0.5">|</span>
                <span className="text-xs text-blue-200">Insurance Logo</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-12 pt-6 border-t border-white/20 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-200/80 text-xs">
            © 2024 InsuraX.com. All rights reserved.
          </p>
          
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-blue-200/80 hover:text-orange-400 transition-colors duration-200">
              <span className="sr-only">Facebook</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-blue-200/80 hover:text-orange-400 transition-colors duration-200">
              <span className="sr-only">Twitter</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a href="#" className="text-blue-200/80 hover:text-orange-400 transition-colors duration-200">
              <span className="sr-only">LinkedIn</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#" className="text-blue-200/80 hover:text-orange-400 transition-colors duration-200">
              <span className="sr-only">YouTube</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer