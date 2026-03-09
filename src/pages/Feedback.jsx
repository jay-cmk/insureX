import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaRegStar } from 'react-icons/fa';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    review: ''
  });

  const reviews = [
    {
      name: 'Nisha Mary',
      rating: 5,
      content: "I'm very satisfied because my claim of over ₹2 L has been settled as a result of your team effort. However, I was very upset with the insurer, who delayed the claim for almost 2 months. But with your support and interaction, the claim was settled within 30 days & I appreciate it a lot."
    },
    {
      name: 'Vijay Rathod',
      rating: 5,
      content: "InsuraX has been a savior during a medical emergency in my family recently. My wife was admitted in the hospital, and the insurance company declined my claim request. The InsuraX team handled the situation very well and I received the claim right on time."
    },
    {
      name: 'Priya Sharma',
      rating: 5,
      content: "Excellent service! The team was very supportive throughout the process. Found a great health insurance plan at an affordable price."
    },
    {
      name: 'Amit Kumar',
      rating: 5,
      content: "Best insurance comparison platform. Saved me both time and money. Highly recommended!"
    }
  ];

  const handleRatingClick = (value) => {
    setRating(value);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', { rating, ...formData });
  };

  return (
    <section className="relative overflow-hidden py-12 bg-slate-50">
      {/* NEW ELEGANT TEXTURE PATTERN */}
      
      {/* Soft gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/80"></div>
      
      {/* Minimal grid lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #64748b 1px, transparent 1px),
              linear-gradient(to bottom, #64748b 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>
      
      {/* Soft floating circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
      
      {/* Delicate lines pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, #334155 0px, #334155 1px, transparent 1px, transparent 30px),
              repeating-linear-gradient(-45deg, #334155 0px, #334155 1px, transparent 1px, transparent 30px)
            `,
          }}
        />
      </div>
      
      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '100px 100px',
          }}
        />
      </div>
      
      {/* Abstract shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-100/20 rounded-full border border-blue-200/30"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-100/20 rounded-full border border-purple-200/30"></div>
        <div className="absolute top-40 right-1/4 w-40 h-40 bg-indigo-100/20 rounded-lg rotate-45 border border-indigo-200/30"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
         
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Share your Valuable Feedback
          </h2>
          <p className="text-gray-600">
            Was the Information Helpful?
          </p>
        </motion.div>

        {/* First Row - Image + Form */}
        <div className="grid md:grid-cols-2 gap-8 items-start mb-10">
          {/* Left Side - Dummy Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Rating Display - Above Image */}
            <div className="mb-4 bg-white/70 backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
              <h3 className="text-base font-medium text-gray-700 mb-3">
                Select Your Rating
              </h3>
              
              {/* Stars */}
              <div className="flex gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRatingClick(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    {star <= (hoverRating || rating) ? (
                      <FaStar className="w-6 h-6 text-yellow-400" />
                    ) : (
                      <FaRegStar className="w-6 h-6 text-gray-300" />
                    )}
                  </button>
                ))}
              </div>

              {/* Rating Number and Count */}
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-blue-600">4.7</span>
                <span className="text-xs text-gray-500">Rated by 2885 customers</span>
              </div>
            </div>

            {/* Dummy Image */}
            <div className="bg-white/70 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm border border-white/60 p-6">
              <div className="flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">💬</span>
                </div>
                <h4 className="text-base font-medium text-gray-700 mb-1">Your Opinion Matters</h4>
                <p className="text-xs text-gray-500 text-center">Help us improve our services with your valuable feedback</p>
                
                {/* Mini stats */}
                <div className="flex gap-4 mt-4 pt-3 border-t border-gray-200/50 w-full justify-center">
                  <div className="text-center">
                    <div className="text-xs font-semibold text-blue-600">2.8k+</div>
                    <div className="text-[10px] text-gray-400">Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-semibold text-blue-600">4.7</div>
                    <div className="text-[10px] text-gray-400">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/70 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white/60"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              REVIEW
            </h3>
            
            <p className="text-sm text-gray-600 mb-5">
              Do you have any thoughts you'd like to share?
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all text-sm"
                  placeholder="Enter your name"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all text-sm"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all text-sm"
                  placeholder="Review title"
                  required
                />
              </div>

              {/* Write Your Review */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Write Your Review
                </label>
                <textarea
                  name="review"
                  value={formData.review}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-2.5 bg-white/90 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition-all text-sm resize-none"
                  placeholder="Share your experience..."
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 shadow-sm"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Second Row - Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-base font-semibold text-gray-800 mb-3">
            Customer Reviews
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-sm rounded-lg p-4 shadow-sm border border-white/60"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center text-white font-bold text-[10px] flex-shrink-0">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xs font-semibold text-gray-800">
                        {review.name}
                      </h4>
                      <div className="flex gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <FaStar key={i} className="w-2.5 h-2.5 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-600 leading-relaxed">
                      "{review.content}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Link */}
          <div className="text-center mt-4">
            <button className="text-xs text-blue-500 hover:text-blue-600 font-medium">
              View all 2,885 reviews →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Feedback;