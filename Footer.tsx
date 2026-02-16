
import React from 'react';
import { Menu, X, BookOpen, Search } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Archive', id: 'archive' },
    { label: 'Research Assistant', id: 'ai' },
    { label: 'About', id: 'about' },
    { label: 'Submit', id: 'submit' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <BookOpen className="h-6 w-6 text-stone-800" />
            <span className="ml-2 text-xl font-bold serif-title tracking-tight text-stone-900">HumanitiesRead</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors hover:text-stone-900 ${
                  currentPage === item.id ? 'text-stone-900 border-b-2 border-stone-900' : 'text-stone-500'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="p-2 text-stone-500 hover:text-stone-900 transition-colors">
              <Search className="h-5 w-5" />
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-500 hover:text-stone-900">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200 py-4 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 text-base font-medium ${
                currentPage === item.id ? 'text-stone-900 bg-stone-50' : 'text-stone-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
