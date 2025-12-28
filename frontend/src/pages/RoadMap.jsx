import React from 'react'
import { FaClock,FaRoad } from "react-icons/fa";

const RoadMap = () => {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-teal-50 via-white to-teal-100">

      <div className="max-w-4xl mx-auto px-4 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5
                        bg-teal-100 text-teal-700 text-sm
                        rounded-full font-medium mb-6">
          <FaClock className="text-xs" />
          Coming Soon
        </div>

        {/* Card */}
        <div className="bg-white/70 backdrop-blur-lg
                        border border-teal-100 rounded-2xl
                        shadow-xl p-10 max-w-2xl mx-auto">

          {/* Icon */}
          <div className="w-14 h-14 mx-auto flex items-center justify-center
                          rounded-full bg-gradient-to-br from-teal-400 to-teal-600
                          text-white text-2xl shadow-md mb-6">
            <FaRoad />
          </div>

          {/* Title */}
          <h2 className="text-3xl font-semibold text-gray-800">
            Role-based <span className="text-teal-500">Roadmaps</span>
          </h2>

          {/* Description */}
          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
            We’re building structured roadmaps for roles like
            <span className="font-medium text-gray-800"> SDE-1, Data Analyst, </span>
            and more — curated from real interview experiences.
          </p>

          {/* Divider */}
          <div className="w-20 h-[2px] bg-teal-400/40 mx-auto my-6 rounded-full" />

          {/* Footer Text */}
          <p className="text-sm text-gray-500">
            🚀 Launching soon. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  )
}

export default RoadMap
