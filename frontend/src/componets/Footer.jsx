import { Link } from "react-router-dom";
import { DataUser } from "../Context/DataContest";
import { useContext } from "react";
const Footer = () => {
  const {contactUser}=useContext(DataUser)
  return (
    <footer className="bg-zinc-900 text-zinc-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* App Info */}
        <div>
          <h2 className="text-lg font-bold text-white mb-2">
            Product Catalog App
          </h2>
          <p className="text-sm text-zinc-400">
            A platform where users can register their products, upload images,
            set prices, and sell products easily through a simple interface.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-bold text-white mb-2">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/product" className="hover:text-white transition">
                Products
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-bold text-white mb-2">
            Contact
          </h2>
          <p className="text-sm">Email: {contactUser.email}</p>
          <p className="text-sm">Phone: +91{contactUser.phone} </p>
          <p className="text-sm">India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-700 text-center py-4 text-sm text-zinc-500">
        © {new Date().getFullYear()} Product Catalog App. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
