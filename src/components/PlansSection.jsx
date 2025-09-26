import React from "react";
import { FaCheck } from "react-icons/fa";
import AnimatedSection from './AnimatedSection';

const PlansSection = () => {
  const plans = [
    {
      id: 1,
      name: "Free",
      price: "$0",
      period: "/month",
      features: [
        "Basic task management",
        "Up to 3 projects",
        "Email support",
      ],
      buttonText: "Get Started",
    },
    {
      id: 2,
      name: "Pro",
      price: "$12",
      period: "/month",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "Priority support",
      ],
      buttonText: "Upgrade Now",
    },
    {
      id: 3,
      name: "Team",
      price: "$25",
      period: "/month",
      features: [
        "Team collaboration",
        "Dedicated workspace",
        "24/7 support",
      ],
      buttonText: "Get Team Plan",
    },
  ];

  return (
    <AnimatedSection>
    <section className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Pricing Options
        </h2>
        <p className="text-gray-600 mb-12">
          Choose the plan that fits your needs and scale your productivity.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-2xl shadow hover:shadow-xl transition p-8 flex flex-col items-center border-1 border-gray-200">
              <h3 className="text-2xl font-semibold text-gray-800">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold text-gray-900">
                {plan.price}
                <span className="text-lg font-medium text-gray-600">{plan.period}</span>
              </p>

              <ul className="mt-6 space-y-3 text-gray-700">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <FaCheck className="text-green-500" /> {feature}
                  </li>
                ))}
              </ul>

              <button
                className="mt-8 px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition cursor-pointer">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
};

export default PlansSection;
