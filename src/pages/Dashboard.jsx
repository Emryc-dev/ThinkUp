import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/Sidebar';
import { generateProjectIdea } from '../services/geminiService';

export default function Dashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Form states
  const [projectType, setProjectType] = useState('');
  const [domain, setDomain] = useState('');
  const [difficulty, setDifficulty] = useState('debutant');
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [customTech, setCustomTech] = useState('');
  
  // Loading and generated idea states
  const [loading, setLoading] = useState(false);
  const [generatedIdea, setGeneratedIdea] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    // Charger les idées sauvegardées du localStorage
    const savedIdeas = localStorage.getItem('userIdeas');
    if (savedIdeas) {
      try {
        setIdeas(JSON.parse(savedIdeas));
      } catch (error) {
        console.error('Erreur lors du chargement des idées:', error);
      }
    }
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    navigate('/login');
    return null;
  }

  const projectTypes = [
    'Site Web',
    'App Web',
    'App Mobile',
    'Logiciels',
    'Jeux Vidéos',
    'Intelligence Artificielle',
    'IoT',
    'Réseaux',
    'Systèmes Embarqués',
    'Blockchain',
    'Cybersécurité',
    'Big Data'
  ];

  const domains = [
    'Santé',
    'Éducation',
    'Finance',
    'E-commerce',
    'Social',
    'Productivité',
    'Divertissement',
    'Sport',
    'Environnement',
    'Transport',
    'Immobilier',
    'Autre'
  ];

  const technologies = [
    'React',
    'Vue.js',
    'Angular',
    'Node.js',
    'Python',
    'Java',
    'C++',
    'C#',
    'PHP',
    'Django',
    'Flask',
    'Spring Boot',
    'MySQL',
    'MongoDB',
    'PostgreSQL',
    'Firebase',
    'GraphQL',
    'REST API',
    'Docker',
    'Kubernetes',
    'AWS',
    'Google Cloud',
    'Azure'
  ];

  const toggleTech = (tech) => {
    if (selectedTechs.includes(tech)) {
      setSelectedTechs(selectedTechs.filter(t => t !== tech));
    } else {
      setSelectedTechs([...selectedTechs, tech]);
    }
  };

  const addCustomTech = () => {
    if (customTech.trim() && !selectedTechs.includes(customTech.trim())) {
      setSelectedTechs([...selectedTechs, customTech.trim()]);
      setCustomTech('');
    }
  };

  const handleGenerateIdea = async (e) => {
    e.preventDefault();
    
    if (!projectType || !domain) {
      setError('Veuillez sélectionner un type de projet et un domaine');
      return;
    }

    if (selectedTechs.length === 0) {
      setError('Veuillez sélectionner au moins une technologie');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const idea = await generateProjectIdea(
        projectType,
        domain,
        difficulty,
        selectedTechs.join(', ')
      );
      setGeneratedIdea(idea);
    } catch (err) {
      setError('Erreur lors de la génération de l\'idée. Vérifiez votre clé API Gemini.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveIdea = () => {
    if (!generatedIdea) return;

    const ideaToSave = {
      id: Date.now(),
      title: generatedIdea.title,
      description: generatedIdea.description,
      projectType,
      domain,
      difficulty,
      technologies: selectedTechs,
      fullData: generatedIdea,
      createdAt: new Date().toLocaleDateString('fr-FR'),
    };

    setIdeas([ideaToSave, ...ideas]);
    localStorage.setItem('userIdeas', JSON.stringify([ideaToSave, ...ideas]));
    
    // Reset form
    setProjectType('');
    setDomain('');
    setSelectedTechs([]);
    setGeneratedIdea(null);
    setCustomTech('');
    
    alert('Idée sauvegardée avec succès!');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 lg:flex-row">
      {/* Sidebar - Mobile/Tablet Slide-out */}
      <>
        {/* Overlay Backdrop */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white transform transition-transform duration-300 z-40 lg:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
          <Sidebar ideas={ideas} isMobile={true} onClose={() => setSidebarOpen(false)} user={user} onLogout={handleLogout} />
        </div>
      </>
      
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block w-64 bg-gray-900 text-white">
        <Sidebar ideas={ideas} isMobile={false} user={user} onLogout={handleLogout} />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 md:px-8 py-4 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
            >
              <svg className="w-6 h-6 text-gray-700 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-text dark:text-white">Tableau de bord</h1>
          </div>
          <div className="flex items-center space-x-3 md:space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              title="Changer le thème"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l1.414 1.414a1 1 0 001.414-1.414l-1.414-1.414a1 1 0 00-1.414 1.414zm2.828-2.828l1.414-1.414a1 1 0 00-1.414-1.414l-1.414 1.414a1 1 0 001.414 1.414zM13 11a1 1 0 110 2h-2a1 1 0 110-2h2zm-6 0a1 1 0 110 2H5a1 1 0 110-2h2z" clipRule="evenodd"></path>
                </svg>
              )}
            </button>
            <span className="hidden sm:inline text-gray-600 dark:text-gray-400 text-sm md:text-base">Bienvenue, {user.name}</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Formulaire */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 md:p-6 sticky top-0">
                  <h2 className="text-lg md:text-xl font-bold text-text dark:text-white mb-4 md:mb-6">Paramètres</h2>
                  
                  <form onSubmit={handleGenerateIdea} className="space-y-3 md:space-y-4">
                    {error && (
                      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm px-3 py-2 rounded">
                        {error}
                      </div>
                    )}

                    {/* Type de Projet */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text dark:text-white mb-1 md:mb-2">
                        Type de Projet *
                      </label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-xs md:text-sm dark:bg-gray-700 dark:text-white"
                      >
                        <option value="">Choisir...</option>
                        {projectTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Domaine */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text dark:text-white mb-1 md:mb-2">
                        Domaine *
                      </label>
                      <select
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-xs md:text-sm dark:bg-gray-700 dark:text-white"
                      >
                        <option value="">Choisir...</option>
                        {domains.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Difficulté */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text dark:text-white mb-1 md:mb-2">
                        Difficulté
                      </label>
                      <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-xs md:text-sm dark:bg-gray-700 dark:text-white"
                      >
                        <option value="debutant">Débutant</option>
                        <option value="intermediaire">Intermédiaire</option>
                        <option value="avance">Avancé</option>
                      </select>
                    </div>

                    {/* Technologies */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text dark:text-white mb-1 md:mb-2">
                        Technologies *
                      </label>
                      <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-2 md:p-3 max-h-40 overflow-y-auto">
                        {technologies.map(tech => (
                          <label key={tech} className="flex items-center py-1 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 px-2 rounded text-xs md:text-sm">
                            <input
                              type="checkbox"
                              checked={selectedTechs.includes(tech)}
                              onChange={() => toggleTech(tech)}
                              className="w-4 h-4 text-primary rounded"
                            />
                            <span className="ml-2 text-gray-700 dark:text-gray-300">{tech}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Tech personnalisée */}
                    <div>
                      <label className="block text-xs md:text-sm font-medium text-text dark:text-white mb-1 md:mb-2">
                        Ajouter une technologie
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customTech}
                          onChange={(e) => setCustomTech(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && addCustomTech()}
                          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-xs md:text-sm outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white"
                          placeholder="Ex: Typescript"
                        />
                        <button
                          type="button"
                          onClick={addCustomTech}
                          className="bg-primary text-white px-3 py-2 rounded-lg text-xs md:text-sm hover:opacity-90 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {selectedTechs.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedTechs.map(tech => (
                          <span key={tech} className="bg-primary bg-opacity-20 text-primary text-xs px-2 py-1 rounded-full flex items-center gap-1">
                            {tech}
                            <button
                              type="button"
                              onClick={() => setSelectedTechs(selectedTechs.filter(t => t !== tech))}
                              className="font-bold hover:opacity-70"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-premium text-white py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:opacity-90 transition duration-300 disabled:opacity-50"
                    >
                      {loading ? 'Génération en cours...' : 'Générer une idée'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Résultat */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                {generatedIdea ? (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 md:p-8 overflow-auto max-h-[70vh]">
                    <div className="mb-4 md:mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-text dark:text-white mb-2">{generatedIdea.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg mb-4">{generatedIdea.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
                        <div className="bg-primary bg-opacity-10 dark:bg-primary/20 p-3 md:p-4 rounded-lg">
                          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium">Type</p>
                          <p className="font-bold text-primary text-sm md:text-base">{projectType}</p>
                        </div>
                        <div className="bg-primary bg-opacity-10 dark:bg-primary/20 p-3 md:p-4 rounded-lg">
                          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium">Domaine</p>
                          <p className="font-bold text-primary text-sm md:text-base">{domain}</p>
                        </div>
                      </div>
                    </div>

                    {generatedIdea.objectives && (
                      <div className="mb-4 md:mb-6">
                        <h4 className="font-bold text-text dark:text-white mb-2 md:mb-3 text-sm md:text-base">Objectifs</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                          {generatedIdea.objectives.map((obj, idx) => (
                            <li key={idx}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {generatedIdea.features && (
                      <div className="mb-4 md:mb-6">
                        <h4 className="font-bold text-text dark:text-white mb-2 md:mb-3 text-sm md:text-base">Fonctionnalités principales</h4>
                        <ul className="list-disc list-inside space-y-1 md:space-y-2 text-gray-700 dark:text-gray-300 text-sm md:text-base">
                          {generatedIdea.features.map((feat, idx) => (
                            <li key={idx}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {generatedIdea.requiredSkills && (
                      <div className="mb-4 md:mb-6">
                        <h4 className="font-bold text-text dark:text-white mb-2 md:mb-3 text-sm md:text-base">Compétences requises</h4>
                        <div className="flex flex-wrap gap-2">
                          {generatedIdea.requiredSkills.map((skill, idx) => (
                            <span key={idx} className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs md:text-sm px-2 md:px-3 py-1 rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {generatedIdea.estimatedTime && (
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 md:p-4 mb-4 md:mb-6">
                        <p className="text-xs md:text-sm text-yellow-800 dark:text-yellow-200">
                          <strong>Temps estimé:</strong> {generatedIdea.estimatedTime}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                      <button
                        onClick={saveIdea}
                        className="flex-1 bg-gradient-premium text-white py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:opacity-90 transition"
                      >
                        Sauvegarder cette idée
                      </button>
                      <button
                        onClick={() => setGeneratedIdea(null)}
                        className="flex-1 bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-white py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-gray-400 dark:hover:bg-gray-600 transition"
                      >
                        Générer une autre
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-12 text-center flex flex-col items-center justify-center">
                    <svg className="w-12 md:w-16 h-12 md:h-16 mx-auto text-gray-400 dark:text-gray-500 mb-3 md:mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <h3 className="text-lg md:text-xl font-bold text-text dark:text-white mb-2">Prêt à générer une idée?</h3>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Configurez les paramètres à gauche et cliquez sur "Générer une idée"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
