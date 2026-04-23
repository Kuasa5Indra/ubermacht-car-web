import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[calc(100vh-80px)] overflow-hidden">
      <img 
        src="/assets/hero-main.png" 
        alt="Ubermacht Hero" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center lg:justify-start px-4 lg:px-24">
        <div className="max-w-4xl text-white text-center lg:text-left">
          <p className="text-lg lg:text-xl font-bold uppercase tracking-[0.2em] mb-4">The Ultimate Luxury Vehicle</p>
          <h1 className="text-5xl lg:text-[8rem] font-black uppercase mb-8 leading-[0.9] tracking-tighter">
            The Design <br className="hidden lg:block" /> Of Driving
          </h1>
          <div className="flex justify-center lg:justify-start gap-4">
            <button className="btn btn-primary btn-lg btn-block !rounded-none text-white font-bold uppercase tracking-widest hover:bg-secondary transition-all w-full lg:w-fit">
              Discover Now
            </button>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
