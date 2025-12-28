import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const View = () => {


    const location = useLocation();
    const { companyName, companyImage, companyId } = location.state || {};
    const navigate = useNavigate();


  const roles = [
    { id: 1, name: "Software Engineer" },
    { id: 2, name: "Senior Software Engineer" },
    { id: 3, name: "Full Stack Developer" },
    { id: 4, name: "Data Scientist" },
    { id: 5, name: "Product Manager" },
    { id: 6, name: "UX/UI Designer" },
    { id: 7, name: "QA Engineer" },
    { id: 8, name: "DevOps Engineer" },
    { id: 9, name: "Intern" },
    { id: 10, name: "Other" },
  ];

  return (
    <div className='w-full py-15 mb-20'>
    
      <div className='mx-auto max-w-[1200px] '>

        <div className="flex items-center justify-center gap-4 py-10">
          <img
            src={companyImage}
            className="w-30 h-30 object-cover rounded bg-white shadow-lg border border-slate-500 p-3 "
          />
        
        </div>
         
        <h1 className='text-center text-5xl font-bold text-gray-800'>Roles</h1>
        <p className='text-center text-gray-500 text-lg mt-3'>
          Explore real interview journeys from top companies
        </p>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10'>
          {roles.map((item) => (
            <div onClick={()=>navigate('/role-experience', {
               state: {
                companyId,   // ✅ IMPORTANT
                companyName,
                companyImage,
                role: item.name,
              },
            })}
              key={item.id}
              className='cursor-pointer bg-white p-8 rounded-2xl shadow-xl 
                         flex justify-center items-center text-center 
                         hover:shadow-2xl hover:scale-105 transition-transform duration-300'
            >
              <p className='text-lg font-semibold text-gray-800'>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default View
