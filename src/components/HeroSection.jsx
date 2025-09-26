import React from "react";
import AnimatedSection from "./AnimatedSection";

const HeroSection = () => {
return (
    <AnimatedSection>
    <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-blue-500 to-indigo-800 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Welcome to TaskFlow
        </h1>
        <p className="max-w-2xl text-lg md:text-xl mb-8">
        Organize your tasks and boost your productivity.
        </p>
        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-200 transition cursor-pointer">
        Get Started
        </button>
    </section>
    </AnimatedSection>
);
};

export default HeroSection;
