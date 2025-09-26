import React, { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

const ReviewsSection = () => {
const [reviews] = useState([
    {
    id: 1,
    name: "Sarah Johnson",
    role: "Project Manager",
    text: "TaskFlow has completely transformed the way our team collaborates. Deadlines are no longer stressful!",
    icon: <FaQuoteLeft className="text-blue-700 text-3xl" />,
    },
    {
    id: 2,
    name: "Michael Lee",
    role: "Software Engineer",
    text: "Clean UI, smooth workflow, and powerful features. TaskFlow keeps me focused and productive.",
    icon: <FaQuoteLeft className="text-blue-700 text-3xl" />,
    },
    {
    id: 3,
    name: "Emily Carter",
    role: "Designer",
    text: "I love how intuitive TaskFlow is. It helps me manage projects and stay aligned with my team easily.",
    icon: <FaQuoteLeft className="text-blue-700 text-3xl" />,
    },
]);

return (
    <AnimatedSection>
    <section className="w-full py-16 bg-gray-50">
    <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10">
        What Our Users Say
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
        {reviews.map((review) => (
            <div
            key={review.id}
            className="bg-white border-1 border-gray-200 shadow rounded-2xl p-6 flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
            {review.icon}
            <p className="mt-4 text-gray-600 italic">"{review.text}"</p>
            <h3 className="mt-6 font-semibold text-lg text-gray-800">
                {review.name}
            </h3>
            <span className="text-sm text-gray-500">{review.role}</span>
            </div>
        ))}
        </div>
    </div>
    </section>
    </AnimatedSection>
);
};

export default ReviewsSection;
