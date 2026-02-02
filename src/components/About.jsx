import React from 'react';

    function About() {
      const logoUrl = "https://storage.googleapis.com/lexis-ia.firebasestorage.app/users/SJEo27e7kKcf4P6ZuyPzZX5Qsjy2/projects/0b9ee697-593d-4457-8698-f108c3f8f415/logos/logo-primary.svg";

      return (
        <section id="about" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold font-heading text-text dark:text-white mb-4">À Propos de ThinkUp</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-body">
              ThinkUp est né du désir de donner du pouvoir aux développeurs étudiants. Nous comprenons le défi de trouver
              des projets significatifs qui s'alignent avec votre parcours d'apprentissage et vos aspirations professionnelles.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center md:space-x-12 space-y-8 md:space-y-0">
              <div className="md:w-1/3">
                <img src={logoUrl} alt="ThinkUp Logo" className="w-48 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold font-heading text-text dark:text-white mb-3">Notre Mission</h3>
                <p className="text-gray-700 dark:text-gray-300 font-body">
                  Fournir une plateforme intelligente qui inspire la créativité et guide les développeurs étudiants
                  vers des projets impactants, favorisant la croissance et l'innovation.
                </p>
              </div>
              <div className="md:w-1/3">
                <h3 className="text-2xl font-semibold font-heading text-text dark:text-white mb-3">Notre Vision</h3>
                <p className="text-gray-700 dark:text-gray-300 font-body">
                  Être la ressource de premier plan pour les développeurs étudiants du monde entier, transformant la façon dont ils découvrent,
                  planifient et exécutent leurs projets de codage.
                </p>
              </div>
            </div>
          </div>
        </section>
      );
    }

    export default About;