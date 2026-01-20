import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const token = localStorage.getItem("token");

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-black/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Som<span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Stream</span>
          </h1>
        </Link>
        
        {/* Mobile Toggle */}
        <button 
          onClick={() => setOpen(!open)}
          type="button" 
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600"
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
          </svg>
        </button>

        {/* Desktop Menu */}
        <div className="hidden w-full md:block md:w-auto">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-800 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
            <li>
              <Link to="/" className="block py-2 px-3 text-white rounded hover:text-red-500 md:p-0 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/movies" className="block py-2 px-3 text-white rounded hover:text-red-500 md:p-0 transition-colors">Movies</Link>
            </li>
            {token && (
              <li>
                <Link to="/favorites" className="block py-2 px-3 text-white rounded hover:text-red-500 md:p-0 transition-colors">Favorites</Link>
              </li>
            )}
            <li>
              {!token ? (
                <Link to="/login" className="block py-2 px-3 text-white bg-red-600 rounded hover:bg-red-700 md:bg-transparent md:text-red-500 md:p-0">Login</Link>
              ) : (
                <button
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.reload();
                  }}
                  className="block py-2 px-3 text-gray-400 hover:text-white md:p-0"
                >
                  Logout
                </button>
              )}
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 absolute w-full">
           <ul className="flex flex-col p-4 font-medium space-y-2">
            <li>
              <Link to="/" className="block py-2 px-3 text-white rounded hover:bg-white/10" onClick={() => setOpen(false)}>Home</Link>
            </li>
            <li>
              <Link to="/movies" className="block py-2 px-3 text-white rounded hover:bg-white/10" onClick={() => setOpen(false)}>Movies</Link>
            </li>
            {token && (
               <li>
               <Link to="/favorites" className="block py-2 px-3 text-white rounded hover:bg-white/10" onClick={() => setOpen(false)}>Favorites</Link>
             </li>
            )}
            <li>
               <Link to="/login" className="block py-2 px-3 text-white rounded hover:bg-white/10" onClick={() => setOpen(false)}>Login</Link>
            </li>
           </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
