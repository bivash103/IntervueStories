import React from "react";
import { FaEnvelope, FaUser, FaCommentDots } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-teal-50 via-white to-teal-100">

      {/* Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[2px]
                      bg-gradient-to-r from-transparent via-teal-400 to-transparent" />

      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800">
            Get in <span className="text-teal-500">Touch</span>
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Have an interview experience to share or a question to ask?
            We’d love to hear from you.
          </p>
        </div>

        {/* Card */}
        <div className="relative bg-white/70 backdrop-blur-xl
                        border border-teal-100 rounded-2xl shadow-xl
                        p-10 max-w-3xl mx-auto">

          <form className="space-y-6">

            {/* Name */}
            <div className="relative">
              <FaUser className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
              <input
                type="text"
                placeholder="Your Name"
                className="w-full pl-12 pr-4 py-3 rounded-lg
                           border border-gray-200 bg-white
                           focus:outline-none focus:ring-2 focus:ring-teal-400
                           transition-all"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full pl-12 pr-4 py-3 rounded-lg
                           border border-gray-200 bg-white
                           focus:outline-none focus:ring-2 focus:ring-teal-400
                           transition-all"
              />
            </div>

            {/* Message */}
            <div className="relative">
              <FaCommentDots className="absolute top-4 left-4 text-gray-400" />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full pl-12 pr-4 py-3 rounded-lg
                           border border-gray-200 bg-white resize-none
                           focus:outline-none focus:ring-2 focus:ring-teal-400
                           transition-all"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold text-white
                         bg-gradient-to-r from-teal-500 to-teal-600
                         hover:from-teal-600 hover:to-teal-700
                         transition-all shadow-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;


