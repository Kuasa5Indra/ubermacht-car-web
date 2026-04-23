import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-base-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-24 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Contact & Info */}
          <div>
            <h3 className="text-nav-emphasis uppercase mb-8">Contact & Info</h3>
            <ul className="space-y-4 text-sm text-gray-600 uppercase tracking-wider">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Ubermacht</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Press Release</a></li>
            </ul>
          </div>
          
          {/* Assistance & Services */}
          <div>
            <h3 className="text-nav-emphasis uppercase mb-8">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-600 uppercase tracking-wider">
              <li><a href="#" className="hover:text-primary transition-colors">Ubermacht Financial Services</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Service & Parts</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Insurance</a></li>
            </ul>
          </div>
          
          {/* Models */}
          <div>
            <h3 className="text-nav-emphasis uppercase mb-8">Experience Ubermacht</h3>
            <ul className="space-y-4 text-sm text-gray-600 uppercase tracking-wider">
              <li><a href="#" className="hover:text-primary transition-colors">Test Drive</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Virtual Showroom</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Lifestyle Shop</a></li>
            </ul>
          </div>
          
          {/* Social */}
          <div>
            <h3 className="text-nav-emphasis uppercase mb-8">Follow Us</h3>
            <div className="flex gap-4">
               {/* Simplified Social Icons */}
               <div className="w-8 h-8 bg-base-200 hover:bg-primary transition-all cursor-pointer"></div>
               <div className="w-8 h-8 bg-base-200 hover:bg-primary transition-all cursor-pointer"></div>
               <div className="w-8 h-8 bg-base-200 hover:bg-primary transition-all cursor-pointer"></div>
               <div className="w-8 h-8 bg-base-200 hover:bg-primary transition-all cursor-pointer"></div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-base-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-400">
          <p>© Übermacht AG 2026. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">Cookies</a>
            <a href="#" className="hover:text-primary">Legal Disclaimer</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
