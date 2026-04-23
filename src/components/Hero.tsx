import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[calc(100vh-80px)] overflow-hidden">
      <img 
        src="/assets/hero-main.png" 
        alt="Ubermacht Hero" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40 flex items-center px-4 lg:px-24">
        <div className="max-w-4xl text-white">
          <p className="text-xl font-bold uppercase tracking-[0.2em] mb-4">The Ultimate Luxury Vehicle</p>
          <h1 className="text-display-hero mb-8">
            The Design <br /> Of Driving
          </h1>
          <div className="flex gap-4">
            <button className="btn btn-primary btn-lg px-12 !rounded-none text-white font-bold uppercase tracking-widest hover:bg-secondary transition-all">
              Discover Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
