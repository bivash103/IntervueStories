import React from "react";
import { useNavigate } from "react-router-dom";
import { FaBuilding, FaRocket } from "react-icons/fa";

const Expericen = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gray-50 py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Select Type of Company
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Explore real interview journeys from top companies.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Service Based */}
          <div
            
            className="group  rounded-3xl p-14
                       bg-gradient-to-br from-blue-100 to-indigo-200
                       shadow-xl hover:shadow-2xl
                       transition-all duration-300
                       hover:-translate-y-3"
          >
            <div className="flex items-center gap-5 mb-6">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-600 text-white">
                <FaBuilding size={26} />
              </div>
              <h2 className="text-3xl font-semibold text-gray-800">
                Service Based
              </h2>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              Interview experiences from service-based companies focusing on
              aptitude, core concepts, and project discussions.
            </p>

            <p className="mt-8 font-medium text-blue-700 group-hover:underline
            cursor-pointer"
             onClick={() => navigate("/service-based")}>
              Explore Interviews →
            </p>
          </div>

          {/* Product Based */}
          <div
         
            className="group  rounded-3xl p-14
                       bg-gradient-to-br from-teal-100 to-emerald-200
                       shadow-xl hover:shadow-2xl
                       transition-all duration-300
                       hover:-translate-y-3"
          >
            <div className="flex items-center gap-5 mb-6">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-emerald-600 text-white">
                <FaRocket size={26} />
              </div>
              <h2 className="text-3xl font-semibold text-gray-800">
                Product Based
              </h2>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed">
              Real interview journeys from product-based companies with strong
              emphasis on DSA, problem solving, and system thinking.
            </p>

            <p className="mt-8 font-medium text-emerald-700 group-hover:underline
            cursor-pointer"
               onClick={() => navigate("/product-based")}>
              Explore Interviews →
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Expericen;

