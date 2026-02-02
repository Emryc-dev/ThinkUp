import React from 'react';

    function Features() {
      const features = [
        {
          icon: '💡',
          title: 'Génération d\'idées personnalisées',
          description: 'Obtenez des idées de projets adaptées à votre domaine, vos préférences technologiques et votre niveau d\'études.',
        },
        {
          icon: '🚀',
          title: 'Plusieurs niveaux de difficulté',
          description: 'Choisissez entre les projets faciles, moyens ou difficiles pour correspondre à vos compétences actuelles.',
        },
        {
          icon: '💾',
          title: 'Sauvegardez et organisez vos idées',
          description: 'Créez un compte pour sauvegarder vos idées de projets préférées et les revisiter à tout moment.',
        },
        {
          icon: '🌐',
          title: 'Domaines de projets variés',
          description: 'Explorez des idées à travers le web, mobile, développement de jeux, ingénierie logicielle, et bien plus.',
        },
      ];

      return (
        <section id="features" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold font-heading text-text dark:text-white mb-4">Fonctionnalités qui inspirent la créativité</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-body">
              ThinkUp est conçu pour autonomiser les développeurs étudiants avec des outils innovants pour trouver leur prochain grand projet.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
                >
                  <div className="text-5xl mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-semibold font-heading text-text dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 font-body">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    export default Features;