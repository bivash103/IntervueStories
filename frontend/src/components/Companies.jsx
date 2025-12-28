import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CardForViewOrShare from './CardForViewOrShare';
import toast from 'react-hot-toast';

const Companies = () => {
  const [showCard, setShowCard] = useState(false);
  const [companyImage, setCompanyImage] = useState(null);
  const [productCompanies, setProductCompanies] = useState([]);
  const [serviceCompanies, setServiceCompanies] = useState([]);

  const BASE_URL = import.meta.env.VITE_API_URL;


  const handleClose = () => {
    setShowCard(false);
    setCompanyImage(null);
  };

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        // Fetch product-based companies
        const productRes = await fetch(`${BASE_URL}/api/company?type=product`);
        const productData = await productRes.json();
        if (productData.success) {
          setProductCompanies(productData.companies);
        } else {
          toast.error(productData.message || "Failed to fetch product-based companies");
        }

        // Fetch service-based companies
        const serviceRes = await fetch(`${BASE_URL}/api/company?type=service`);
        const serviceData = await serviceRes.json();
        if (serviceData.success) {
          setServiceCompanies(serviceData.companies);
        } else {
          toast.error(serviceData.message || "Failed to fetch service-based companies");
        }
      } catch (err) {
        toast.error(err.message);
      }
    };

    fetchCompanies();
  }, []);

  return (
    <div className='w-full mt-10 overflow-x-hidden'>
      <div className='mx-auto max-w-[1200px] py-16 md:py-24'>

        <h1 className='text-center text-4xl md:text-5xl font-semibold text-black/70'>Companies</h1>
        <p className='text-center text-slate-500 text-sm md:text-lg mt-3'>
          Explore real interview journeys from top companies.
        </p>

        {/* Service-based companies */}
        <div className='grid grid-cols-1 md:grid-cols-3
         gap-5  md:gap-10 mt-10 place-items-center'>
          {serviceCompanies.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className='cursor-pointer'
              onClick={() => {
                setCompanyImage(item);
                setShowCard(true);
              }}
            >
            <div className="w-40 h-40 flex items-center justify-center
             bg-white border border-slate-500 shadow-2xl overflow-hidden
             transition-transform duration-300 hover:scale-110 rounded-lg p-4">
                  <img
                  src={item.logo}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain "
                  />
            </div>
              <p className='text-center mt-5 text-slate-700 font-medium '>{item.name}</p>
            </div>
          ))}
        </div>

        {/* Product-based companies */}
        <div className='grid grid-cols-1 md:grid-cols-3
         gap-5  md:gap-10 mt-10 place-items-center'>
          {productCompanies.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className='cursor-pointer'
              onClick={() => {
                setCompanyImage(item);
                setShowCard(true);
              }}
            >
              <div className="w-40 h-40 flex items-center justify-center
             bg-white border border-slate-500 shadow-2xl overflow-hidden
               transition-transform duration-300 hover:scale-110 rounded-lg p-4">
                  <img
                  src={item.logo}
                  alt={item.name}
                  className="max-w-full max-h-full object-contain "
                  />
            </div>
              <p className='text-center mt-5 text-slate-700 font-medium first-letter:uppercase'>{item.name}</p>
            </div>
          ))}
        </div>

        {/* Card modal */}
        {showCard && companyImage && (
          <CardForViewOrShare company={companyImage} onClose={handleClose} />
        )}

        {/* Explore all link */}
        <div onClick={()=>scroll(0,0)}
        className='flex items-center justify-center mt-10 py-10'>
          <Link 
            to={'/experience'} 
            className='px-6 py-3 bg-slate-500/30 rounded cursor-pointer hover:bg-teal-500/40 transition-all duration-300'
          >
            <p >Explore All Companies</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Companies;

