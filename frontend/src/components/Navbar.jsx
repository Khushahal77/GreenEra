import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Leaf, User, ChevronDown, Moon, Sun, ShieldCheck } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [aiDropdown, setAiDropdown] = useState(false);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // Dark mode
  const [dark, setDark] = useState(() => localStorage.getItem('greenera-theme') === 'dark');

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('greenera-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('greenera-theme', 'light');
    }
  }, [dark]);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-primary" />
              <span className="font-bold text-2xl text-green-dark dark:text-green-400">GreenEra</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">Home</Link>
            <Link to="/services" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">Services</Link>
            <Link to="/dumpster" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">Dumpster Rental</Link>

            {/* AI Tools Dropdown */}
            <div className="relative"
              onMouseEnter={() => setAiDropdown(true)}
              onMouseLeave={() => setAiDropdown(false)}
            >
              <button
                onClick={() => setAiDropdown(!aiDropdown)}
                className="flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition py-2"
              >
                AI Tools <ChevronDown className={`h-4 w-4 transition-transform ${aiDropdown ? 'rotate-180' : ''}`} />
              </button>
              {aiDropdown && (
                <div className="absolute top-full left-0 w-56 pt-1 z-50">
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 py-2">
                    <Link to="/waste-classifier" onClick={() => setAiDropdown(false)} className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 hover:text-green-primary transition">🤖 Waste Classifier</Link>
                    <Link to="/carbon-calculator" onClick={() => setAiDropdown(false)} className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 hover:text-green-primary transition">🌍 Carbon Calculator</Link>
                    <Link to="/route-optimizer" onClick={() => setAiDropdown(false)} className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-700 hover:text-green-primary transition">🗺️ Route Optimizer</Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">About</Link>
            <Link to="/reviews" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">Reviews</Link>
            <Link to="/faq" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">FAQ</Link>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium transition">Contact</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {dark ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-gray-600" />}
            </button>

            {userInfo ? (
              userInfo.role === 'admin' ? (
                <div className="flex items-center space-x-4">
                  <Link to="/admin" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium">
                    <ShieldCheck className="h-5 w-5 mr-1" /> Admin Panel
                  </Link>
                  <button onClick={handleLogout} className="bg-green-primary text-white px-4 py-2 rounded-md hover:bg-green-dark transition">Logout</button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/dashboard" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-green-primary font-medium">
                    <User className="h-5 w-5 mr-1" /> Dashboard
                  </Link>
                  <button onClick={handleLogout} className="bg-green-primary text-white px-4 py-2 rounded-md hover:bg-green-dark transition">Logout</button>
                </div>
              )
            ) : (
              <>
                <Link to="/login" className="text-green-primary font-medium hover:text-green-dark transition">Login</Link>
                <Link to="/register" className="bg-green-primary text-white px-4 py-2 rounded-md hover:bg-green-dark transition shadow-sm hover:shadow-md">Register</Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 transition">
              {dark ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-gray-600" />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 dark:text-gray-300 hover:text-green-primary focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Home</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Services</Link>
            <Link to="/dumpster" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Dumpster Rental</Link>
            <div className="border-t border-gray-100 dark:border-gray-700 my-2 mx-3"></div>
            <p className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Tools</p>
            <Link to="/waste-classifier" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">🤖 Waste Classifier</Link>
            <Link to="/carbon-calculator" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">🌍 Carbon Calculator</Link>
            <Link to="/route-optimizer" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">🗺️ Route Optimizer</Link>
            <div className="border-t border-gray-100 dark:border-gray-700 my-2 mx-3"></div>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">About</Link>
            <Link to="/reviews" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Reviews</Link>
            <Link to="/faq" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">FAQ</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Contact</Link>
            {userInfo ? (
              userInfo.role === 'admin' ? (
                <>
                  <div className="border-t border-gray-100 dark:border-gray-700 my-2 mx-3"></div>
                  <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Admin Panel</Link>
                  <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Logout</button>
                </>
              ) : (
                <>
                  <div className="border-t border-gray-100 dark:border-gray-700 my-2 mx-3"></div>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Dashboard</Link>
                  <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Logout</button>
                </>
              )
            ) : (
              <>
                <div className="border-t border-gray-100 dark:border-gray-700 my-2 mx-3"></div>
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-green-primary font-medium hover:bg-green-50 dark:hover:bg-gray-800 rounded-md">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
