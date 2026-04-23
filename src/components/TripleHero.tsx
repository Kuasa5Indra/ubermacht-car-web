import React from 'react';

const TripleHero: React.FC = () => {
  const heroes = [
    {
      title: "The Ultimate Supercar",
      subtitle: "Discover Now",
      image: "/assets/hero-sc1-wide.png",
      linkText: "Learn More",

      position: "lg:object-right" // Car is on the right
    },
    {
      title: "The All-New Übermacht Niobe",
      subtitle: "Discover Übermacht Electric Cars",
      image: "/assets/hero-niobe-wide.png",
      linkText: "Explore Models",
      position: "lg:object-left" // Car is on the left
    },

    {
      title: "Stay Connected with Übermacht",
      subtitle: "Register Now",
      image: "/assets/hero-register.png",
      linkText: "Join the Club",
      position: "lg:object-center"
    }
  ];

  return (
    <div className="w-full flex flex-col gap-8 bg-white p-4 lg:p-12">
      {heroes.map((hero, index) => (
        <section 
          key={index} 
          className="relative w-full h-auto lg:h-[700px] flex flex-col lg:block bg-black overflow-hidden group"
        >
          {/* Image Container */}
          <div className="relative w-full h-[400px] lg:h-full lg:absolute lg:inset-0 overflow-hidden">
            <img 
              src={hero.image} 
              alt={hero.title} 
              className={`w-full h-full object-cover ${hero.position} transition-transform duration-1000 group-hover:scale-105`}
            />
            {/* Gradient Overlay for Desktop */}
            <div className={`hidden lg:block absolute inset-0 bg-gradient-to-t ${index === 1 ? 'lg:bg-gradient-to-l' : 'lg:bg-gradient-to-r'} from-black/60 via-black/20 to-transparent`}></div>

          </div>
          
          {/* Text Content */}
          <div className={`relative w-full lg:absolute lg:inset-0 flex flex-col justify-end lg:justify-center ${index === 1 ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} p-8 lg:px-24 text-white bg-black lg:bg-transparent min-h-[300px] lg:min-h-0`}>
            <div className="max-w-2xl">
              <p className="text-sm lg:text-lg font-bold uppercase tracking-widest mb-2 lg:mb-4 text-primary lg:text-white/80">
                {hero.subtitle}
              </p>
              <h2 className="text-3xl lg:text-6xl font-light uppercase mb-8 leading-tight">
                {hero.title}
              </h2>
              <div className={`flex ${index === 1 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                <button className="btn btn-outline border-white text-white !rounded-none w-full lg:w-fit px-12 hover:bg-white hover:text-black transition-all uppercase tracking-widest text-xs lg:text-sm">
                  {hero.linkText}
                </button>
              </div>
            </div>
          </div>

        </section>
      ))}
    </div>
  );


};

export default TripleHero;
