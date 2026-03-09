import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const insuranceCategories = [
    {
      name: "Health Insurance",
      dropdownItems: [
        "Health Insurance Companies",
        "Best Health Insurance Plans",
        "Family Health Insurance",
        "Critical Illness Insurance",
        "Senior Citizen Insurance",
        "Health Insurance Calculator"
      ]
    },
    {
      name: "Term Insurance",
      dropdownItems: [
        "Term Insurance Plans",
        "Best Term Insurance",
        "Term Insurance Calculator",
        "Return of Premium"
      ]
    },
    {
      name: "Life Insurance",
      dropdownItems: [
        "Life Insurance Plans",
        "ULIP Plans",
        "Endowment Plans",
        "Retirement Plans"
      ]
    },
    {
      name: "Articles",
      dropdownItems: [
        "Insurance Guides",
        "Latest News",
        "Insurance Tips"
      ]
    },
    {
      name: "Support",
      dropdownItems: [
        "FAQs",
        "Contact Us",
        "Claim Support"
      ]
    }
  ];

  return (
    <motion.nav
      className="bg-gradient-to-br from-blue-50 sticky top-0 z-50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-full px-6 lg:px-8">
        <div className="flex items-center justify-between h-11"> {/* Reduced height */}

          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-lg font-bold text-blue-600">
              InsuraX
            </span>
            <span className="text-[8px] tracking-wider text-gray-400 -mt-0.5">
              Insurance Experts
            </span>
          </Link>

          {/* Right Navigation */}
          <div className="flex items-center space-x-1">

            {insuranceCategories.map((category) => (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => setOpenDropdown(category.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium transition-all duration-200  {/* Reduced py-3 to py-1.5 */}
                  ${
                    openDropdown === category.name
                      ? "text-blue-600"
                      : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  {category.name}

                  <svg
                    className={`w-3 h-3 transition-all duration-200 ${
                      openDropdown === category.name ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <AnimatePresence>
                  {openDropdown === category.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-0 w-56 bg-slate-50 shadow-lg py-1"
                    >
                      {category.dropdownItems.map((item, index) => (
                        <Link
                          key={index}
                          to="#"
                          className="block px-4 py-2 text-xs text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                        >
                          {item}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Buttons */}
            <Link
              to="/buy"
              className="ml-3 px-4 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200"
            >
              Buy Now
            </Link>

            <Link
              to="/login"
              className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-blue-600"
            >
              Login
            </Link>

          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;