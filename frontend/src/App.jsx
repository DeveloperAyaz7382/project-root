import React, { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import JobsList from "./pages/JobsList";
import AddEditJob from "./pages/AddEditJob";
import "antd/dist/reset.css";
import "./index.css";
import { Menu, X, Facebook, Twitter, Linkedin } from "lucide-react"; // icons

export default function App() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Jobs" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      {/* ===== NAVBAR ===== */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition"
          >
            JobBoard
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`${
                  location.pathname === link.to
                    ? "text-indigo-600"
                    : "text-gray-600 hover:text-indigo-500"
                } font-medium transition`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <Link
            to="/jobs/new"
            className="hidden md:inline-block ml-6 px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            + Post Job
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block ${
                  location.pathname === link.to
                    ? "text-indigo-600"
                    : "text-gray-600 hover:text-indigo-500"
                } font-medium`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/jobs/new"
              className="block w-full text-center px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              + Post Job
            </Link>
          </div>
        )}
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-grow container mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<JobsList />} />
          <Route path="/jobs/new" element={<AddEditJob />} />
          <Route path="/jobs/:id/edit" element={<AddEditJob />} />
        </Routes>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-semibold text-white">JobBoard</h3>
            <p className="mt-3 text-sm">
              Find your dream job or the perfect candidate. JobBoard connects
              top talent with great opportunities.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-3">
              Stay Connected
            </h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-white"><Facebook size={18} /></a>
              <a href="#" className="hover:text-white"><Twitter size={18} /></a>
              <a href="#" className="hover:text-white"><Linkedin size={18} /></a>
            </div>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter email"
                className="flex-1 px-3 py-2 border border-gray-600 bg-gray-800 text-sm rounded-l focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-r-lg hover:bg-indigo-700 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} JobBoard. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
