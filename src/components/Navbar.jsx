import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const logoUrl = "https://storage.googleapis.com/lexis-ia.firebasestorage.app/users/SJEo27e7kKcf4P6ZuyPzZX5Qsjy2/projects/0b9ee697-593d-4457-8698-f108c3f8f415/logos/logo-primary.svg";

      return (
        <nav className="bg-white dark:bg-gray-900 shadow-md py-4 px-6 md:px-12 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <a href="/" className="flex items-center space-x-2">
              <img src={logoUrl} alt="ThinkUp Logo" className="h-8" />
              <span className="text-2xl font-bold font-heading text-text dark:text-white">ThinkUp</span>
            </a>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-text dark:text-gray-300 hover:text-primary font-body font-medium transition duration-300">Fonctionnalités</a>
              <a href="#social-proof" className="text-text dark:text-gray-300 hover:text-primary font-body font-medium transition duration-300">Témoignages</a>
              <a href="#about" className="text-text dark:text-gray-300 hover:text-primary font-body font-medium transition duration-300">À Propos</a>
              <a href="#contact" className="text-text dark:text-gray-300 hover:text-primary font-body font-medium transition duration-300">Contact</a>
            </div>
            <Link to="/login" className="hidden md:block bg-gradient-premium text-white px-6 py-2 rounded-full font-body font-semibold hover:opacity-90 transition duration-300 shadow-lg">
              Commencer
            </Link>
            <button className="md:hidden text-text dark:text-gray-300 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </nav>
      );
    }

    export default Navbar;