import React from "react";
import { FaUsers, FaTasks, FaCheckCircle } from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

const FeaturesSection = () => {
  const features = [
    {
      icon: <FaTasks size={40} />,
      title: "Task Management",
      desc: "Easily create, edit, and track tasks.",
    },
    {
      icon: <FaUsers size={40} />,
      title: "Collaboration",
      desc: "Work together with your team seamlessly.",
    },
    {
      icon: <FaCheckCircle size={40} />,
      title: "Productivity Boost",
      desc: "Stay organized and meet deadlines.",
    },
  ];

  return (
    <AnimatedSection>
    <section className="px-6 py-16 bg-gray-50">
      <h2 className="text-3xl text-gray-800 font-bold text-center mb-12">
        Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-white border-1 border-gray-200 p-6 rounded-xl shadow hover:shadow-xl transition text-center"
          >
            <div className="text-blue-700 flex justify-center mb-4">
              {f.icon}
            </div>
            <h3 className="text-xl text-gray-800 font-semibold mb-2">
              {f.title}
            </h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
    </AnimatedSection>
  );
};

export default FeaturesSection;
