import React from 'react';

const PageLayout = ({ title, children }) => {
  return (
    <div className="bg-black min-h-screen text-white pt-24 px-6 md:px-16 pb-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 border-b border-gray-800 pb-4 text-red-600">{title}</h1>
        <div className="text-gray-300 leading-relaxed text-lg space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
