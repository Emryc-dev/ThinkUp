import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/Sidebar';

export default function SavedIdeas() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [ideas, setIdeas] = React.useState(() => {
    return JSON.parse(localStorage.getItem('userIdeas') || '[]');
  });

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

  const deleteIdea = (id) => {
    setIdeas(ideas.filter(idea => idea.id !== id));
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar ideas={ideas} />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-8 py-4">
          <h1 className="text-2xl font-bold text-text">Mes idées sauvegardées</h1>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-6xl mx-auto">
            {ideas.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <h2 className="text-xl font-bold text-text mb-2">Aucune idée sauvegardée</h2>
                <p className="text-gray-600">Créez votre première idée dans le tableau de bord!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ideas.map((idea) => (
                  <div key={idea.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-bold text-text text-lg flex-1">{idea.title}</h3>
                        <span className="bg-primary bg-opacity-10 text-primary text-xs px-2 py-1 rounded">
                          {idea.category}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {idea.description}
                      </p>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <span className="text-xs text-gray-500">{idea.createdAt}</span>
                        <button
                          onClick={() => deleteIdea(idea.id)}
                          className="text-red-500 hover:text-red-700 transition text-sm font-semibold"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
