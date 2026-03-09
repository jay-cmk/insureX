import React, { useState } from "react";
import { motion } from "framer-motion";

const Partners = () => {
  // Using the image URLs directly
  const partners = [
    {
      url: "https://cdn.InsuraX.com/cms-media/universal-sompo-general-insurance-logo-web6173-1731910101.png",
      name: "Universal Sompo",
      fallback: "UNIVERSAL SOMPO"
    },
    {
      url: "https://cdn.InsuraX.com/cms-media/star-health-insurance-logo-web946-1724843013.webp",
      name: "Star Health",
      fallback: "STAR Health"
    },
    {
      url: "https://cdn.InsuraX.com/cms-media/care-health-insurance-logo-web3900-1731910648.webp",
      name: "Care Health",
      fallback: "CARE Health"
    },
    {
      url: "https://cdn.InsuraX.com/cms-media/niva-bupa-health-insurance-logo-web226-1731911379.webp",
      name: "Niva Bupa",
      fallback: "NIVA BUPA"
    },
    {
      url: "https://cdn.InsuraX.com/cms-media/aditya-birla-health-insurance-logo-web3506-1731911495.webp",
      name: "Aditya Birla",
      fallback: "ADITYA BIRLA"
    },
    {
      url: "https://cdn.InsuraX.com/cms-media/universal-sompo-general-insurance-logo-web6173-1731910101.png",
      name: "Universal Sompo",
      fallback: "UNIVERSAL SOMPO"
    }
  ];

  // Duplicate partners multiple times for smoother infinite scroll
  const scrollingPartners = [...partners, ...partners, ...partners];

  // Custom image component with fallback
  const PartnerImage = ({ partner }) => {
    const [imgError, setImgError] = useState(false);

    if (imgError) {
      return (
        <div className="text-center px-4">
          <div className="font-bold text-gray-700 text-sm whitespace-nowrap">{partner.fallback}</div>
          <div className="text-xs text-gray-500">Insurance</div>
        </div>
      );
    }

    return (
      <img
        src={partner.url}
        alt={partner.name}
        className="object-contain max-h-16 w-auto"
        onError={() => setImgError(true)}
        loading="lazy"
      />
    );
  };

  return (
    <section className="py-6 bg-gray-100 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-orange-500 font-semibold tracking-widest uppercase">
            PARTNERS
          </p>
          <h2 className="text-4xl font-semibold text-blue-900 mt-2">
            Our Insurance Partners
          </h2>
          <p className="text-gray-600 mt-3">
            We're associated with India's most trusted insurance companies
          </p>
        </motion.div>
      </div>

      {/* Full Width Scrolling Logos - Right to Left */}
      <div className="w-full py-8 overflow-hidden">
        <div className="relative flex w-full">
          {/* First scrolling row - Right to Left */}
          <motion.div
            className="flex items-center gap-16 whitespace-nowrap"
            animate={{
              x: [0, -2400],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {scrollingPartners.map((partner, index) => (
              <div
                key={`row1-${index}`}
                className="flex items-center justify-center flex-shrink-0"
                style={{ minWidth: '180px' }}
              >
                <PartnerImage partner={partner} />
              </div>
            ))}
          </motion.div>

          {/* Second scrolling row - Duplicate for seamless loop */}
          <motion.div
            className="flex items-center gap-16 whitespace-nowrap absolute top-0"
            animate={{
              x: [0, -2400],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            style={{
              left: "2400px",
            }}
          >
            {scrollingPartners.map((partner, index) => (
              <div
                key={`row2-${index}`}
                className="flex items-center justify-center flex-shrink-0"
                style={{ minWidth: '180px' }}
              >
                <PartnerImage partner={partner} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlays for Smooth Edge Effect */}
      <div className="relative w-full -mt-8">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-100 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-100 to-transparent z-10 pointer-events-none"></div>
      </div>

      {/* Pause on hover */}
      <style>{`
        .relative:hover .flex {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};

export default Partners;