import React from "react";

const FullInterviewCard = ({ onClose, data }) => {
  return (
    <div
      onClick={onClose}
      className="
        fixed inset-0 z-50
        bg-black/50 backdrop-blur-sm
        flex justify-center items-start
        py-10 px-4
        overflow-y-auto
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative bg-white w-full max-w-[900px]
          rounded-3xl
          p-6 md:p-10
          shadow-2xl
          border border-slate-200
          overflow-hidden
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="
            absolute top-5 right-5
            text-gray-500 text-xl
            hover:text-red-500
            transition
          "
        >
          ✕
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Interview Experience
          </h1>

          <p className="text-gray-500 mt-1">
            {data.candidateName}
          </p>

          <span
            className="
              inline-block mt-3
              px-4 py-1
              rounded-full
              bg-teal-50
              text-teal-600
              font-medium
            "
          >
            {data.role}
          </span>
        </div>

        <hr className="border-slate-200 mb-6" />

        {/* Introduction */}
        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2">
            Introduction
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {data.intro}
          </p>
        </section>

        {/* Interview Rounds */}
        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
            Interview Rounds
          </h2>

          <div className="space-y-5">
            {data.rounds.map((round, index) => (
              <div
                key={index}
                className="
                  p-5
                  rounded-xl
                  border border-slate-200
                  bg-slate-50
                  hover:bg-slate-100
                  transition
                "
              >
                <h3 className="font-semibold text-lg text-teal-700">
                  {index + 1}. {round.title}
                </h3>

                <p className="text-gray-700 mt-2 leading-relaxed">
                  {round.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2">
            Tips
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {data.tips}
          </p>
        </section>
      </div>
    </div>
  );
};

export default FullInterviewCard;


