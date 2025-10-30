import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-50">
      <div className="relative w-20 h-20">
        {/* 4 sides of square */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-blue-500 animate-draw-top"></div>
        <div className="absolute top-0 right-0 w-[3px] h-full bg-blue-500 animate-draw-right"></div>
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-blue-500 animate-draw-bottom"></div>
        <div className="absolute top-0 left-0 w-[3px] h-full bg-blue-500 animate-draw-left"></div>
      </div>
      <p className="mt-6 text-blue-400 text-lg font-montserrat tracking-wide animate-pulse">
        Onboarding...
      </p>
    </div>
  );
};

export default Loader;
