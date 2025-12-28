import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import FullInterviewCard from "./FullInterviewCard";
import { useAppContext } from "../context/AppContext";

const RoleExperience = () => {

  const location = useLocation();
  const { companyId, companyName, companyImage, role } = location.state || {};
  console.log("STATE RECEIVED:", location.state);
  const navigate = useNavigate();

  const BASE_URL = import.meta.env.VITE_API_URL;


  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [fullInterviewShow, setFullInterviewShow] = useState(false);
  const [selectInterview, setSelectInterview] = useState(null);

  const [visible, setVisible] = useState(6);
  const {token} = useAppContext()

  const handleMore = () => setVisible((prev) => prev + 6);

  // --- FETCH FROM BACKEND ---
  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        let url = `${BASE_URL}/api/interviews/by-role?companyId=${companyId}`;
        if (role) url += `&role=${encodeURIComponent(role)}`;


        const res = await fetch(url, {
          headers: {
            "Content-Type": "application/json",
            Authorization: ` ${token}`, // make sure your backend expects "Bearer "
          },
        });

        const data = await res.json();
      

        if (data.success) {
          setInterviews(data.interviews);
        }
      } catch (err) {
        console.error("Error fetching interviews:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, [companyId, role, token]);


  // Loader
 if (loading) {
  return (
    <div className="flex justify-center items-center py-32">
      <div className="flex flex-col items-center gap-4">

        {/* Spinner */}
        <div className="w-12 h-12 rounded-full border-4 border-teal-200
                        border-t-teal-500 animate-spin" />

        {/* Text */}
        <p className="text-gray-500 text-lg font-medium">
          Loading interview experiences...
        </p>
      </div>
    </div>
  );
}


  return (
    <div className="max-w-6xl mx-auto py-10 px-6">

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <img
          src={companyImage}
          className="w-16 h-16 rounded-xl object-cover bg-white shadow-xl border border-slate-500 p-2"
        />
        <div>
          <h1 className="text-3xl font-bold first-letter:uppercase">{companyName}</h1>
          <p className="text-gray-600">Role: {role}</p>
        </div>
      </div>

     {interviews.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
        
        {/* Icon */}
        <div className="w-20 h-20 flex items-center justify-center 
          rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 
          text-white text-4xl shadow-lg mb-6">
          🎤
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          No Interview Experiences Yet
        </h2>

        {/* Description */}
        <p className="text-gray-500 max-w-md mb-6">
          Looks like no one has shared their interview experience for this role.
          Be the first to help the community 🚀
        </p>

        {/* CTA Button (optional) */}
        <button onClick={()=> navigate('/experience')}
          className="px-6 py-2 rounded-full text-white font-medium
          bg-gradient-to-r from-teal-500 to-cyan-600
          hover:opacity-90 cursor-pointer transition-all duration-300 shadow-md"
        >
          Share Your Experience
        </button>

      </div>
    ): (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {interviews.slice(0, visible).map((exp) => (
      <div
        key={exp._id}
        className="relative bg-white rounded-2xl border border-slate-200 
        shadow-md hover:shadow-2xl transition-all duration-300
        hover:-translate-y-1 group overflow-hidden"
      >
        {/* Top Accent */}
        <div className="h-1 bg-gradient-to-r from-teal-400 to-emerald-500" />

        <div className="p-6 flex flex-col h-full">
          {/* Name */}
          <h2 className="text-xl font-semibold text-slate-800 mb-1">
            {exp.name}
          </h2>

          {/* Role */}
          <p className="text-sm text-teal-600 font-medium mb-3">
            {exp.role}
          </p>

          {/* Description */}
          <p className="text-slate-500 text-sm flex-grow">
            Real interview experience shared by the candidate.
          </p>

          {/* Button */}
          <button
            onClick={() => {
              setFullInterviewShow(true);
              setSelectInterview(exp);
            }}
            className="mt-6 w-full py-2.5 rounded-full font-semibold text-white
            bg-gradient-to-r from-teal-500 to-emerald-500
            hover:from-teal-600 hover:to-emerald-600
            transition-all duration-300 cursor-pointer"
          >
            View Experience →
          </button>
        </div>
      </div>
  ))}
</div>

      )}

      {/* Load More */}
      {interviews.length > 0 && visible < interviews.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={handleMore}
            className="px-6 py-2 bg-slate-500/30 rounded 
            hover:bg-teal-500/40 transition-all duration-300 flex items-center gap-2"
          >
            <p>More</p>
            <FaArrowRightLong />
          </button>
        </div>
      )}

      {/* Full Interview Popup */}
      {fullInterviewShow && (
        <FullInterviewCard
          data={selectInterview}
          onClose={() => setFullInterviewShow(false)}
        />
      )}
    </div>
  );
};

export default RoleExperience;
