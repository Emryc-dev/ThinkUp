import React from 'react';

    function Contact() {
      return (
        <section id="contact" className="py-16 md:py-24 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold font-heading text-text dark:text-white mb-4">Nous Contacter</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-body">
              Vous avez des questions, des commentaires ou vous voulez juste dire bonjour? Nous aimerions vous entendre!
            </p>

            <div className="max-w-xl mx-auto bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-left text-sm font-medium text-gray-700 dark:text-gray-300 font-body">Nom</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white sm:text-sm font-body"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-left text-sm font-medium text-gray-700 dark:text-gray-300 font-body">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white sm:text-sm font-body"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-left text-sm font-medium text-gray-700 dark:text-gray-300 font-body">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-primary focus:border-primary dark:bg-gray-700 dark:text-white sm:text-sm font-body"
                    placeholder="Votre message..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-premium text-white px-6 py-3 rounded-md font-body font-semibold text-lg hover:opacity-90 transition duration-300 shadow-lg"
                >
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </section>
      );
    }

    export default Contact;