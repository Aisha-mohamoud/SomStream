import React from "react";

const HeroSection = () => {
  return (
    <section className="w-full h-[90vh] bg-transparent text-white flex items-center justify-center text-center px-4">
      
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Unlimited movies, TV shows, and more
        </h1>

        <p className="text-lg md:text-xl mb-6">
          Watch anywhere. Cancel anytime.
        </p>

        <button className="bg-red-600 px-6 py-3 text-lg rounded hover:bg-red-700">
          Get Started
        </button>
      </div>

    </section>
  );
};

export default HeroSection;
