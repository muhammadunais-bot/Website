
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold serif-title text-white mb-4">HumanitiesRead</h3>
          <p className="text-sm leading-relaxed max-w-xs">
            A space for thoughtful engagement with literature and linguistics. Dedicated to careful analysis and intellectual curiosity.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Latest Essays</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Linguistics Research</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Literary Critique</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Archives</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Connect</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Submission Guidelines</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Editor</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Support the Platform</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} HumanitiesRead. Built for scholars, by scholars.</p>
      </div>
    </footer>
  );
};

export default Footer;
