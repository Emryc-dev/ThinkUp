import React from 'react';

    function Hero() {
      const logoUrl = "https://storage.googleapis.com/lexis-ia.firebasestorage.app/users/SJEo27e7kKcf4P6ZuyPzZX5Qsjy2/projects/0b9ee697-593d-4457-8698-f108c3f8f415/logos/logo-primary.svg";

      return (
        <section className="bg-gradient-premium text-white py-20 md:py-32 text-center relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-6 animate-fade-in-up">
              Découvrez votre prochaine grande idée de projet
            </h1>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto font-body animate-fade-in-up delay-200">
              ThinkUp génère des idées de projets adaptées pour les étudiants développeurs en web, mobile, jeux, logiciels et plus, selon vos compétences et vos intérêts.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-400">
              <a href="/login" className="bg-accent text-white px-8 py-3 rounded-full font-body font-semibold text-lg hover:bg-opacity-90 transition duration-300 shadow-xl">
                Générer des idées maintenant
              </a>
              <a href="#features" className="bg-white text-primary px-8 py-3 rounded-full font-body font-semibold text-lg hover:bg-gray-100 transition duration-300 shadow-xl">
                En savoir plus
              </a>
            </div>
          </div>
          {/* Background elements for visual appeal */}
          <div className="absolute inset-0 opacity-20">
            <img src={logoUrl} alt="Background Pattern" className="w-full h-full object-cover object-center" style={{ filter: 'grayscale(100%)' }} />
          </div>
          <style>
            {`
            @keyframes fade-in-up {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .animate-fade-in-up {
              animation: fade-in-up 0.8s ease-out forwards;
              opacity: 0; /* Start hidden */
            }
            .delay-200 { animation-delay: 0.2s; }
            .delay-400 { animation-delay: 0.4s; }
            `}
          </style>
        </section>
      );
    }

    export default Hero;