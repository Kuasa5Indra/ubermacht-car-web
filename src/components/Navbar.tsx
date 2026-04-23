import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar bg-base-100 border-b border-base-300 px-4 lg:px-12 sticky top-0 z-50 h-[80px]">
      <div className="navbar-start">
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-base-content flex items-center justify-center overflow-hidden border-2 border-primary">
             <div className="grid grid-cols-2 grid-rows-2 w-full h-full rotate-45">
                <div className="bg-primary"></div>
                <div className="bg-base-100"></div>
                <div className="bg-base-100"></div>
                <div className="bg-primary"></div>
             </div>
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase">Übermacht</span>
        </a>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-8">
          <li><a className="text-nav-emphasis uppercase hover:text-primary transition-colors">Models</a></li>
          <li><a className="text-nav-emphasis uppercase hover:text-primary transition-colors">Electric</a></li>
          <li><a className="text-nav-emphasis uppercase hover:text-primary transition-colors">Find your Übermacht</a></li>
          <li><a className="text-nav-emphasis uppercase hover:text-primary transition-colors">Services</a></li>
        </ul>
      </div>
      
      <div className="navbar-end gap-4">
        <button className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
