import React, { useState, useEffect } from 'react'
import { CiSearch } from "react-icons/ci";
import CardForViewOrShare from '../components/CardForViewOrShare';
import { FaArrowRightLong } from "react-icons/fa6";
import AddCard from '../components/AddCard';
import toast from 'react-hot-toast';

const ServiceBased = () => {
    const [showCard, setShowCard] = useState(false);
    const [companyImage, setCompanyImage] = useState(null)
    const [visible, setVisible] = useState(8);
    const [add, setAdd] = useState(false);
    const [search, setSearch] = useState('');
    const [companies, setCompanies] = useState([]);
     const BASE_URL = import.meta.env.VITE_API_URL;

    // Fetch service-based companies from backend
    useEffect(() => {
        fetch(`${BASE_URL}/api/company?type=service`)
            .then(res => res.json())
            .then(data => {
                if (data.success) setCompanies(data.companies);
                else toast.error(data.message);
            })
            .catch(err => toast.error(err.message));
    }, []);

    const handlMore = () => setVisible(prev => prev + 8);
    const handleClose = () => {
        setShowCard(false);
        setCompanyImage(null);
        setAdd(false);
    };

    const filterCompanies = companies.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className='w-full mt-10 overflow-x-hidden'>

            <div className='mx-auto overflow-x-hidden max-w-[1200px] py-15 overflow-y-hidden'>
                <p className='text-center mt-5 text-slate-700 font-medium'>
                    If you are not finding your company then click <span className='font-semibold text-black'>add</span> button below
                    and add company and share your experience.
                </p>

                <div className="w-[70%] mx-auto mt-5 flex items-center bg-slate-400/20 py-3 px-5 rounded-full">
                    <CiSearch className="text-2xl text-gray-600" />
                    <input
                        onChange={(e) => setSearch(e.target.value)}
                        type="text"
                        placeholder="Search companies..."
                        className="bg-transparent outline-none ml-3 w-full text-lg text-gray-700"
                    />
                </div>

                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4
                gap-8 md:gap-10 mt-10 place-items-center py-10'>
                    {filterCompanies.slice(0, visible).map((item, index) => (
                        <div
                            onClick={() => {
                                setCompanyImage(item);
                                setShowCard(true);
                            }}
                            key={index}
                            className='cursor-pointer'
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
                            <p className='text-center mt-5 text-slate-700 font-medium 
                            first-letter:uppercase'>{item.name}</p>
                        </div>
                    ))}
                </div>

                <div className='flex flex-col gap-3 w-full items-center justify-center mt-10 py-10'>
                    <button
                        onClick={handlMore}
                        className='px-6 py-2 w-30 bg-slate-500/30 rounded cursor-pointer hover:bg-teal-500/40 transition-all duration- flex items-center justify-center gap-2'
                    >
                        <p>More</p>
                        <FaArrowRightLong />
                    </button>

                    <button
                        onClick={() => setAdd(true)}
                        className='px-6 py-2 w-30 bg-primary rounded cursor-pointer text-white hover:bg-primary-dull transition-all duration-300'
                    >
                        <p>Add</p>
                    </button>
                </div>

                {showCard && companyImage && (
                    <CardForViewOrShare company={companyImage} onClose={handleClose} />
                )}

                {add && (
                    <AddCard add={add} setAdd={setAdd} onClose={handleClose} />
                )}
            </div>
        </div>
    )
}

export default ServiceBased;