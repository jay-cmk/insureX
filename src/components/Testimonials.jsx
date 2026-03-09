import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

const Testimonials = () => {
  const [isHovered, setIsHovered] = useState(false);
  const sliderRef = useRef(null);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      content: 'InsureCompare helped me find the perfect health insurance plan. I saved over 25%!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner',
      content: 'The comparison tools are incredible. Made an informed decision easily.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Teacher',
      content: 'Simple, fast, and reliable. Got comprehensive coverage at a great price.',
      rating: 5,
    },
    {
      name: 'David Patel',
      role: 'Doctor',
      content: 'Excellent service! Found a great life insurance policy for my family.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Marketing Manager',
      content: 'Compared multiple plans and got the best deal. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Robert Wilson',
      role: 'Architect',
      content: 'Great team support. Found an affordable term insurance plan.',
      rating: 5,
    },
    {
      name: 'Lisa Thompson',
      role: 'Nurse',
      content: 'No pushy sales, just transparent advice. They really care.',
      rating: 5,
    },
    {
      name: 'Amit Kumar',
      role: 'Entrepreneur',
      content: 'Best insurance comparison platform. Saved me both time and money.',
      rating: 5,
    }
  ];

  // Triple the testimonials for seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationId;
    let startTime;
    const speed = 0.03; // pixels per millisecond

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      if (!isHovered) {
        slider.scrollLeft += speed * elapsed;
        
        // Reset when we've scrolled past the first set
        if (slider.scrollLeft >= (slider.scrollWidth / 3) * 2) {
          slider.scrollLeft = slider.scrollWidth / 3;
        }
      }
      
      startTime = timestamp;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  const handlePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 260; // Card width + gap
    }
  };

  const handleNext = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 260; // Card width + gap
    }
  };

  // Function to truncate text based on card height
  const truncateText = (text, maxLength = 85) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <section className="relative overflow-hidden py-12 bg-slate-50">
      {/* Texture Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
      
      {/* Dotted pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20px 20px, #3b82f6 1px, transparent 1px),
              radial-gradient(circle at 60px 60px, #60a5fa 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px, 120px 120px',
          }}
        />
      </div>
      
      {/* Diagonal lines */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, #2563eb 0px, #2563eb 1px, transparent 1px, transparent 25px)
            `,
          }}
        />
      </div>
      
      {/* Floating blurred circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      
      {/* Grainy noise */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-multiply">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '150px 150px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Testimonials</span>
          <h2 className="text-2xl font-bold text-gray-900 mt-1 mb-2">
            What Our Customers Say
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say.
          </p>
        </motion.div>

        {/* Slider Container */}
        <div className="relative group">
          {/* Cards Slider - FIXED: overflow-x-auto instead of overflow-x-hidden */}
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="min-w-[240px] w-[240px] h-[200px] flex-shrink-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -3 }}
              >
                <div className="bg-white rounded-lg p-3 shadow-md border border-gray-100 h-full flex flex-col overflow-hidden">
                  {/* Rating */}
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-xs" />
                    ))}
                  </div>
                  
                  {/* Content - Auto adjusts to fit */}
                  <p className="text-gray-700 text-[11px] mb-2 flex-1 leading-tight overflow-hidden">
                    "{truncateText(testimonial.content, 85)}"
                  </p>
                  
                  {/* User Info */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-100 mt-auto">
                    <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-[10px] shadow-md flex-shrink-0">
                      {testimonial.name.split(' ').map(word => word[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 text-[11px] truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-[9px] text-gray-500 truncate">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 bg-white hover:bg-gray-50 text-blue-600 w-7 h-7 rounded-full shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 border border-gray-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
          >
            <FaChevronLeft size={10} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 bg-white hover:bg-gray-50 text-blue-600 w-7 h-7 rounded-full shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 border border-gray-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
          >
            <FaChevronRight size={10} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (sliderRef.current) {
                  sliderRef.current.scrollLeft = 260 * index;
                }
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                index === 0 ? 'w-4 bg-blue-600' : 'bg-gray-300 hover:bg-blue-400'
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 max-w-2xl mx-auto shadow-md border border-white/50">
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Join thousands of satisfied customers
            </h3>
            <p className="text-xs text-gray-600 mb-3">
              Average savings of 22% on insurance premiums
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>
              <span className="text-gray-600 ml-1 text-xs">
                4.9/5 from 2,500+ reviews
              </span>
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">2.5M+</div>
                <div className="text-[10px] text-gray-500">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">25+</div>
                <div className="text-[10px] text-gray-500">Insurers</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-blue-600">4.9</div>
                <div className="text-[10px] text-gray-500">Trustpilot</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Hide scrollbar styles */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;