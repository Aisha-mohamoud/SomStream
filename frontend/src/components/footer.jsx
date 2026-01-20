import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-10 mt-10 ">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Column 1 */}
        <div>
          <h3 className="font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <Link to="/about" className="hover:text-red-500">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-red-500">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-red-500">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>
              <Link to="/help" className="hover:text-red-500">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-red-500">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-red-500">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-red-500">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        {/* Column 3 */}
        <div>
          <h3 className="font-bold mb-4">Contact & Social</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
             <li>
              <a href="mailto:iqramoh71@gmail.com" className="hover:text-red-500 flex items-center gap-2">
                <span>📧</span> iqramoh71@gmail.com
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/share/1AYQAgbauF/" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://x.com/hayat35818" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
                X (Twitter)
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/aisha_mahamud1?igsh=ZWY3YThuZ2cwbGJl" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
                Instagram
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-bold mb-4">Language</h3>
          <select className="bg-black text-white p-2 rounded w-full border-none outline-none">
            <option value="en">English</option>
            <option value="so">Somali</option>
            <option value="ar">Arabic</option>
            <option value="sw">Swahili</option>
          </select>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-8 text-sm">
        &copy; 2026 SomStream. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
