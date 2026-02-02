import React from 'react';

    function SocialProof() {
      const testimonials = [
        {
          quote: "ThinkUp a complètement changé ma façon d'aborder les projets. Les idées personnalisées sont exactes!",
          author: "Alice Dupont",
          role: "Étudiante en Informatique",
        },
        {
          quote: "En tant que débutant, les niveaux de difficulté m'ont aidé à trouver des projets stimulants et réalisables.",
          author: "Bob Martin",
          role: "Développeur Web",
        },
        {
          quote: "Enfin, un outil qui comprend ce dont les développeurs étudiants ont besoin. Hautement recommandé!",
          author: "Charlie Dupuis",
          role: "Passionné de Développement de Jeux",
        },
      ];

      return (
        <section id="social-proof" className="py-16 md:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold font-heading text-text dark:text-white mb-4">Ce que disent les étudiants</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-body">
              Ne nous croyez pas sur parole. Écoutez les étudiants qui construisent déjà des choses incroyables avec ThinkUp.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300"
                >
                  <p className="text-lg italic text-gray-700 dark:text-gray-300 mb-6 font-body">"{testimonial.quote}"</p>
                  <p className="font-semibold text-text dark:text-white font-heading">{testimonial.author}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-body">{testimonial.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    export default SocialProof;