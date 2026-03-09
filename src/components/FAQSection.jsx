import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "How does InsureCompare work?",
      answer: "InsureCompare allows you to compare insurance plans from multiple providers side-by-side. Simply select the type of insurance you need, enter your requirements, and we'll show you the best options available."
    },
    {
      question: "Is InsureCompare free to use?",
      answer: "Yes, our comparison service is completely free for users. We make money through commissions from insurance providers when you purchase a plan through our platform."
    },
    {
      question: "How accurate are the premium quotes?",
      answer: "The premium quotes shown are estimates based on standard rates. Final premiums may vary based on your specific details, medical history, and the underwriting process of the insurance company."
    },
    {
      question: "Can I purchase insurance directly through InsureCompare?",
      answer: "Yes, you can complete your purchase directly through our platform. We partner with insurance providers to offer a seamless buying experience."
    },
    {
      question: "How do I know which insurance plan is right for me?",
      "answer": "Our comparison tools help you evaluate plans based on coverage, premiums, features, and customer reviews. You can also consult with our insurance experts for personalized guidance."
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full mb-4">
            📝 FAQ'S
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Got Questions? <span className="text-orange-500">We've Got Answers</span>
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            Everything you need to know about comparing and buying insurance through our platform.
            Can't find what you're looking for? Feel free to contact our support team.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className={`bg-white rounded-xl border ${openIndex === index ? 'border-orange-200 shadow-md' : 'border-gray-200 hover:border-orange-200'} transition-all duration-300`}>
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${openIndex === index ? 'bg-orange-500 text-white' : 'bg-orange-100 text-orange-600'} transition-colors duration-300`}>
                      {index + 1}
                    </div>
                    <h3 className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${openIndex === index ? 'bg-orange-500' : 'bg-gray-100'} transition-colors duration-300`}
                  >
                    <svg className={`w-3.5 h-3.5 ${openIndex === index ? 'text-white' : 'text-gray-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-4 ml-10">
                        <p className="text-xs text-gray-500 leading-relaxed border-l-2 border-orange-200 pl-4">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions Card */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left text-white">
                <h3 className="text-xl font-semibold mb-2">
                  Still have questions?
                </h3>
                <p className="text-sm text-orange-100 max-w-md">
                  Can't find the answer you're looking for? Please chat with our friendly team.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-2.5 bg-white text-orange-600 text-xs font-semibold rounded-lg hover:bg-orange-50 transition-colors shadow-lg hover:shadow-xl">
                  📧 Email Support
                </button>
                <button className="px-6 py-2.5 bg-orange-600 text-white text-xs font-semibold rounded-lg hover:bg-orange-700 transition-colors shadow-lg hover:shadow-xl">
                  💬 Live Chat Now
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
       
      </div>
    </section>
  )
}

export default FAQSection