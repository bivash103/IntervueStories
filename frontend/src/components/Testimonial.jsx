import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Aarav Mehta",
    role: "Software Engineer Intern",
    location: "Bangalore, India",
    image: "https://img.freepik.com/free-photo/vertical-shot-nice-guy-sitting-chair-street_176420-8226.jpg?semt=ais_hybrid&w=740&q=80",
    rating: 5,
    review: "Amazing platform! Real interview experiences helped me prepare confidently and understand what top companies expect."
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Full-Stack Developer",
    location: "Texas, USA",
    image: "https://img.freepik.com/free-photo/cheerful-woman-with-binoculars_23-2147654303.jpg?semt=ais_hybrid&w=740&q=80",
    rating: 5,
    review: "Very helpful insights from real candidates. Clean design and super easy to navigate. Highly recommended!"
  },
  {
    id: 3,
    name: "Karan Sharma",
    role: "Data Analyst",
    location: "Pune, India",
    image: "https://www.blitzxpat.com/daniel.png",
    rating: 5,
    review: "Loved the detailed interview explanations. Helped me crack my first tech interview with confidence!"
  }
];

const Testimonials = () => {
  return (
    <div className="max-w-[1200px] mx-auto py-16 md:py-22 px-4">

           <h1 className='text-center text-4xl md:text-5xl font-semibold
            text-black/70'>What Our Users Say</h1>

            <p className='text-center text-slate-500 text-sm md:text-lg
            mt-3'>Real stories from candidates who improved their interview preparation using our platform.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 mt-10 py-6">

        {testimonials.map(t => (
          <div key={t.id} className="shadow-lg rounded-2xl p-7 bg-teal-500/10
          transition-all duration-300 hover:-translate-y-2 cursor-pointer">
            <div className="flex items-center gap-4">
              <img className="w-16 h-16 rounded-full object-cover" src={t.image} />
              <div>
                <h3 className="text-xl font-semibold">{t.name}</h3>
                <p className="text-slate-500 text-sm">{t.role}</p>
                <p className="text-slate-400 text-sm">{t.location}</p>
              </div>
            </div>

            <div className="flex gap-1 mt-4 text-blue-500">
              {Array(t.rating).fill("⭐").map((star, i) => <span key={i}>{star}</span>)}
            </div>

            <p className="text-slate-600 mt-4">{t.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;

