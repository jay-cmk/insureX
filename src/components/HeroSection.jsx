// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaUser, FaUsers } from "react-icons/fa";
// import { MdFamilyRestroom } from "react-icons/md";
// import { BsPersonPlusFill } from "react-icons/bs";

// const HeroSection = () => {
//   const [selectedType, setSelectedType] = useState("Health");
//   const [selectedOption, setSelectedOption] = useState("1 Adult");

//   const insuranceOptions = {
//     Health: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
//     Term: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
//     Life: [
//       "1 Adult",
//       "2 Adults",
//       "2 Adults 1 Kids",
//       "2 Adults 2 Kids",
//       "2 Adults 3 Kids",
//       "Other",
//     ],
//   };

//   const iconMap = {
//     "1 Adult": <FaUser size={22} />,
//     "2 Adults": <FaUsers size={22} />,
//     "3 Adults": <FaUsers size={22} />,
//     "4 Adults": <FaUsers size={22} />,
//     "2 Adults 1 Kids": <MdFamilyRestroom size={22} />,
//     "2 Adults 2 Kids": <MdFamilyRestroom size={22} />,
//     "2 Adults 3 Kids": <MdFamilyRestroom size={22} />,
//     Other: <BsPersonPlusFill size={22} />,
//   };

//   const handleTypeChange = (type) => {
//     setSelectedType(type);
//     setSelectedOption(insuranceOptions[type][0]);
//   };

//   return (
//     <section className="relative overflow-hidden">
//       {/* Multiple Texture Background Layers */}
      
//       {/* Base gradient */}
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-gray-50"></div>
      
//       {/* Dotted pattern texture */}
//       <div className="absolute inset-0 opacity-20">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `
//               radial-gradient(circle at 25px 25px, #3b82f6 1.5px, transparent 1.5px),
//               radial-gradient(circle at 75px 75px, #60a5fa 1px, transparent 1px)
//             `,
//             backgroundSize: "100px 100px, 150px 150px",
//           }}
//         />
//       </div>
      
//       {/* Diagonal lines texture */}
//       <div className="absolute inset-0 opacity-5">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `
//               repeating-linear-gradient(45deg, #2563eb 0px, #2563eb 1px, transparent 1px, transparent 15px)
//             `,
//           }}
//         />
//       </div>
      
//       {/* Grainy noise texture */}
//       <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
//             backgroundRepeat: "repeat",
//             backgroundSize: "150px 150px",
//           }}
//         />
//       </div>
      
//       {/* Wavy pattern at bottom */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
//         <svg
//           className="absolute bottom-0 w-full h-32"
//           preserveAspectRatio="none"
//           viewBox="0 0 1440 74"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             d="M0 36L48 42C96 48 192 60 288 60C384 60 480 48 576 42C672 36 768 36 864 42C960 48 1056 60 1152 60C1248 60 1344 48 1392 42L1440 36V74H1392C1344 74 1248 74 1152 74C1056 74 960 74 864 74C768 74 672 74 576 74C480 74 384 74 288 74C192 74 96 74 48 74H0V36Z"
//             fill="#3B82F6"
//             fillOpacity="0.3"
//           />
//         </svg>
//       </div>

//       {/* Content */}
//       <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-16">
//         {/* Top section */}
//         <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">
//           {/* Left content */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             animate={{ opacity: 1, x: 0 }}
//           >
//             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
//               Looking for Insurance?
//               <br />
//               <span className="text-blue-600">We've Got You</span>
//             </h1>

//             <div className="space-y-2 mb-6">
//               {["No Spam", "No mis-selling", "No push sales"].map((item) => (
//                 <div key={item} className="flex items-center gap-2">
//                   <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
//                     <span className="text-white text-xs">✓</span>
//                   </div>
//                   <span className="text-sm text-gray-700">{item}</span>
//                 </div>
//               ))}
//             </div>

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-md relative overflow-hidden group"
//             >
//               <span className="relative z-10">Book a Free Call</span>
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//             </motion.button>

//             <div className="flex items-center gap-6 mt-6">
//               <div>
//                 <div className="text-xl font-bold">2.5M</div>
//                 <div className="text-xs text-gray-500">Trusted Users</div>
//               </div>

//               <div className="w-px h-8 bg-gray-300"></div>

//               <div>
//                 <div className="flex items-center gap-1">
//                   <span className="text-xl font-bold">4.5</span>
//                   <span className="text-yellow-400">★★★★★</span>
//                 </div>
//                 <div className="text-xs text-gray-500">Google Rating</div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right image */}
//           <motion.div
//             initial={{ opacity: 0, x: 40 }}
//             animate={{ opacity: 1, x: 0 }}
//           >
//             <div className="rounded-2xl overflow-hidden shadow-xl relative">
//               <img
//                 src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
//                 alt="Insurance"
//                 className="w-full"
//               />
//               {/* Subtle overlay on image */}
//               <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Insurance selector */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-xl max-w-3xl mx-auto border border-white/50"
//         >
//           {/* Tabs */}
//           <div className="flex justify-between border-b mb-3 text-sm">
//             {["Health", "Term", "Life"].map((type) => (
//               <button
//                 key={type}
//                 onClick={() => handleTypeChange(type)}
//                 className={`pb-2 px-2 font-medium transition relative ${
//                   selectedType === type
//                     ? "text-blue-600"
//                     : "text-gray-600 hover:text-blue-500"
//                 }`}
//               >
//                 {type}
//                 {selectedType === type && (
//                   <motion.div
//                     layoutId="activeTab"
//                     className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
//                   />
//                 )}
//               </button>
//             ))}
//           </div>

//           {/* Title */}
//           <p className="text-center text-blue-600 text-xs font-semibold mb-3">
//             I want to Insure
//           </p>

//           {/* Options */}
//           <div className="flex items-center gap-3">
//             {/* Cards */}
//             <div className="flex gap-2 flex-1 overflow-x-auto pb-1">
//               {insuranceOptions[selectedType].map((option) => (
//                 <button
//                   key={option}
//                   onClick={() => setSelectedOption(option)}
//                   className={`flex flex-col items-center justify-center
//                   min-w-[90px] h-[70px] rounded-lg border text-xs
//                   transition-all duration-200 backdrop-blur-sm
//                   ${
//                     selectedOption === option
//                       ? "border-blue-500 bg-blue-50/80 shadow-md"
//                       : "border-gray-200 bg-white/50 hover:border-blue-300 hover:bg-white/80"
//                   }`}
//                 >
//                   <div className={`mb-1 text-lg ${
//                     selectedOption === option ? "text-blue-600" : "text-gray-600"
//                   }`}>
//                     {iconMap[option]}
//                   </div>

//                   <span className="text-[11px] text-gray-700">
//                     {option}
//                   </span>
//                 </button>
//               ))}
//             </div>

//             {/* Button */}
//             <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shadow-md hover:shadow-lg transition-all">
//               Get quotes
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;




import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaUsers } from "react-icons/fa";
import { MdFamilyRestroom } from "react-icons/md";
import { BsPersonPlusFill } from "react-icons/bs";
import insuranceImg from "../assets/insure.png";

const HeroSection = () => {
  const [selectedType, setSelectedType] = useState("Health");
  const [selectedOption, setSelectedOption] = useState("1 Adult");

  const insuranceOptions = {
    Health: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
    Term: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
    Life: [
      "1 Adult",
      "2 Adults",
      "2 Adults 1 Kids",
      "2 Adults 2 Kids",
      "2 Adults 3 Kids",
      "Other",
    ],
  };

  const iconMap = {
    "1 Adult": <FaUser size={22} />,
    "2 Adults": <FaUsers size={22} />,
    "3 Adults": <FaUsers size={22} />,
    "4 Adults": <FaUsers size={22} />,
    "2 Adults 1 Kids": <MdFamilyRestroom size={22} />,
    "2 Adults 2 Kids": <MdFamilyRestroom size={22} />,
    "2 Adults 3 Kids": <MdFamilyRestroom size={22} />,
    Other: <BsPersonPlusFill size={22} />,
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    setSelectedOption(insuranceOptions[type][0]);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 h-screen"> {/* Added h-screen */}
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
      
      {/* Floating blurred circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute top-40 right-40 w-60 h-60 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #3b82f6 1px, transparent 1px),
              linear-gradient(to bottom, #3b82f6 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      {/* Diagonal lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, #2563eb 0px, #2563eb 2px, transparent 2px, transparent 40px),
              repeating-linear-gradient(135deg, #7c3aed 0px, #7c3aed 2px, transparent 2px, transparent 40px)
            `,
          }}
        />
      </div>
      
      {/* Horizontal lines */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, #1e40af 0px, #1e40af 1px, transparent 1px, transparent 20px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>
      
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Content - Flex column for proper distribution */}
      <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-between  ">
        {/* Top section - Takes remaining space */}
        <div className="flex-1 flex items-center">
          <div className="grid lg:grid-cols-2 gap-4 md:gap-8 w-full">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col justify-center"
            >
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                Looking for Insurance?
                <br />
                <span className="text-blue-600">We've Got You</span>
              </h1>

              <div className="space-y-0.5 my-2 md:my-3">
                {["No Spam", "No mis-selling", "No push sales"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-blue-600 text-white px-5 md:px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 shadow-md w-fit"
              >
                Book a Free Call
              </motion.button>

              <div className="flex items-center gap-4 md:gap-6 mt-3 md:mt-4">
                <div>
                  <div className="text-lg md:text-xl font-bold">2.5M</div>
                  <div className="text-xs text-gray-500">Trusted Users</div>
                </div>

                <div className="w-px h-8 bg-gray-300"></div>

                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg md:text-xl font-bold">4.5</span>
                    <span className="text-yellow-400 text-sm md:text-base">★★★★★</span>
                  </div>
                  <div className="text-xs text-gray-500">Google Rating</div>
                </div>
              </div>
            </motion.div>

            {/* Right image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-center lg:justify-end"
            >
              <div className="overflow-hidden rounded-lg w-full max-w-sm md:max-w-md lg:max-w-lg">
                <img
                  src={insuranceImg}
                  alt="Insurance"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Insurance selector - Fixed at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-sm rounded-xl p-3 md:p-4 shadow-lg max-w-3xl mx-auto border border-white/50 w-full mt-2 md:mt-4"
        >
          {/* Tabs */}
          <div className="flex justify-between border-b mb-2 text-xs md:text-sm">
            {["Health", "Term", "Life"].map((type) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={`pb-1 px-2 font-medium transition ${
                  selectedType === type
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Title */}
          <p className="text-center text-blue-600 text-xs font-semibold mb-2">
            I want to Insure
          </p>

          {/* Options */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Cards */}
            <div className="flex gap-1 md:gap-2 flex-1 overflow-x-auto pb-1">
              {insuranceOptions[selectedType].map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedOption(option)}
                  className={`flex flex-col items-center justify-center
                  min-w-[75px] md:min-w-[85px] h-[60px] md:h-[65px] rounded-lg border text-[10px] md:text-xs
                  transition-all duration-200 backdrop-blur-sm
                  ${
                    selectedOption === option
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 bg-white/50 hover:border-blue-300 hover:bg-white/80"
                  }`}
                >
                  <div className={`text-blue-600 mb-1 text-sm md:text-base`}>
                    {iconMap[option]}
                  </div>

                  <span className="text-[9px] md:text-[10px] text-gray-700">
                    {option}
                  </span>
                </button>
              ))}
            </div>

            {/* Button */}
            <button className="bg-blue-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-md text-[10px] md:text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shadow-md">
              Get quotes
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;


// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaUser, FaUsers } from "react-icons/fa";
// import { MdFamilyRestroom } from "react-icons/md";
// import { BsPersonPlusFill } from "react-icons/bs";

// const HeroSection = () => {
//   const [selectedType, setSelectedType] = useState("Health");
//   const [selectedOption, setSelectedOption] = useState("1 Adult");

//   const insuranceOptions = {
//     Health: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
//     Term: ["1 Adult", "2 Adults", "3 Adults", "4 Adults"],
//     Life: [
//       "1 Adult",
//       "2 Adults",
//       "2 Adults 1 Kids",
//       "2 Adults 2 Kids",
//       "2 Adults 3 Kids",
//       "Other",
//     ],
//   };

//   const iconMap = {
//     "1 Adult": <FaUser size={22} />,
//     "2 Adults": <FaUsers size={22} />,
//     "3 Adults": <FaUsers size={22} />,
//     "4 Adults": <FaUsers size={22} />,
//     "2 Adults 1 Kids": <MdFamilyRestroom size={22} />,
//     "2 Adults 2 Kids": <MdFamilyRestroom size={22} />,
//     "2 Adults 3 Kids": <MdFamilyRestroom size={22} />,
//     Other: <BsPersonPlusFill size={22} />,
//   };

//   const handleTypeChange = (type) => {
//     setSelectedType(type);
//     setSelectedOption(insuranceOptions[type][0]);
//   };

//   return (
//     <section className="relative overflow-hidden bg-slate-50">
//       {/* MODERN MINIMALIST BACKGROUND */}
      
//       {/* Soft gradient base */}
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>
      
//       {/* Floating blurred circles */}
//       <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
//       <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
//       <div className="absolute top-40 right-40 w-60 h-60 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      
//       {/* Subtle grid pattern */}
//       <div className="absolute inset-0 opacity-[0.02]">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `
//               linear-gradient(to right, #64748b 1px, transparent 1px),
//               linear-gradient(to bottom, #64748b 1px, transparent 1px)
//             `,
//             backgroundSize: '50px 50px'
//           }}
//         />
//       </div>
      
//       {/* Diagonal lines */}
//       <div className="absolute inset-0 opacity-[0.02]">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `repeating-linear-gradient(45deg, #334155 0px, #334155 1px, transparent 1px, transparent 30px)`,
//           }}
//         />
//       </div>
      
//       {/* Subtle noise texture */}
//       <div className="absolute inset-0 opacity-[0.02]">
//         <div
//           className="absolute inset-0"
//           style={{
//             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
//             backgroundSize: '100px 100px'
//           }}
//         />
//       </div>

//       {/* Content */}
//       <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-16">

//         {/* Top section */}
//         <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">

//           {/* Left content */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             animate={{ opacity: 1, x: 0 }}
//           >
//             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
//               Looking for Insurance?
//               <br />
//               <span className="text-blue-600">We've Got You</span>
//             </h1>

//             <div className="space-y-2 mb-6">
//               {["No Spam", "No mis-selling", "No push sales"].map((item) => (
//                 <div key={item} className="flex items-center gap-2">
//                   <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
//                     <span className="text-white text-xs">✓</span>
//                   </div>
//                   <span className="text-sm text-gray-700">{item}</span>
//                 </div>
//               ))}
//             </div>

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-md"
//             >
//               Book a Free Call
//             </motion.button>

//             <div className="flex items-center gap-6 mt-6">
//               <div>
//                 <div className="text-xl font-bold">2.5M</div>
//                 <div className="text-xs text-gray-500">Trusted Users</div>
//               </div>

//               <div className="w-px h-8 bg-gray-300"></div>

//               <div>
//                 <div className="flex items-center gap-1">
//                   <span className="text-xl font-bold">4.5</span>
//                   <span className="text-yellow-400">★★★★★</span>
//                 </div>
//                 <div className="text-xs text-gray-500">Google Rating</div>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right image */}
//           <motion.div
//             initial={{ opacity: 0, x: 40 }}
//             animate={{ opacity: 1, x: 0 }}
//           >
//             <div className="rounded-2xl overflow-hidden shadow-xl">
//               <img
//                 src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
//                 alt="Insurance"
//                 className="w-full"
//               />
//             </div>
//           </motion.div>
//         </div>

//         {/* Insurance selector */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg max-w-3xl mx-auto border border-white/50"
//         >
//           {/* Tabs */}
//           <div className="flex justify-between border-b mb-3 text-sm">
//             {["Health", "Term", "Life"].map((type) => (
//               <button
//                 key={type}
//                 onClick={() => handleTypeChange(type)}
//                 className={`pb-2 px-2 font-medium transition ${
//                   selectedType === type
//                     ? "border-b-2 border-blue-600 text-blue-600"
//                     : "text-gray-600"
//                 }`}
//               >
//                 {type}
//               </button>
//             ))}
//           </div>

//           {/* Title */}
//           <p className="text-center text-blue-600 text-xs font-semibold mb-3">
//             I want to Insure
//           </p>

//           {/* Options */}
//           <div className="flex items-center gap-3">

//             {/* Cards */}
//             <div className="flex gap-2 flex-1 overflow-x-auto">
//               {insuranceOptions[selectedType].map((option) => (
//                 <button
//                   key={option}
//                   onClick={() => setSelectedOption(option)}
//                   className={`flex flex-col items-center justify-center
//                   min-w-[90px] h-[70px] rounded-lg border text-xs
//                   transition-all duration-200 backdrop-blur-sm
//                   ${
//                     selectedOption === option
//                       ? "border-blue-500 bg-blue-50"
//                       : "border-gray-200 bg-white/50 hover:border-blue-300 hover:bg-white/80"
//                   }`}
//                 >
//                   <div className="text-blue-600 mb-1 text-lg">
//                     {iconMap[option]}
//                   </div>

//                   <span className="text-[11px] text-gray-700">
//                     {option}
//                   </span>
//                 </button>
//               ))}
//             </div>

//             {/* Button */}
//             <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shadow-md">
//               Get quotes
//             </button>

//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;