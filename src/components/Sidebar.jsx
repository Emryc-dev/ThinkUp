import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ ideas, isMobile = false, onClose, user, onLogout }) {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(!isMobile); // Expanded by default on desktop, collapsed on mobile

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`${!isMobile && isExpanded ? 'w-64' : isMobile ? 'w-full' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
      {/* Logo/Toggle */}
      <div className={`p-4 flex items-center ${isMobile ? 'justify-start' : 'justify-between'} border-b border-gray-800`}>
        {(isExpanded || isMobile) && <span className="font-bold text-lg">ThinkUp</span>}
        {!isMobile && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-gray-800 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className={`flex-1 p-4 space-y-2 ${isMobile ? 'flex flex-col' : ''}`}>
        <Link
          to="/dashboard"
          onClick={() => isMobile && onClose && onClose()}
          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
            isActive('/dashboard')
              ? 'bg-primary text-white'
              : 'text-gray-300 hover:bg-gray-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-2m-9-2h.01M9 15h.01" />
          </svg>
          {(isExpanded || isMobile) && <span>Tableau de bord</span>}
        </Link>

        <Link
          to="/saved-ideas"
          onClick={() => isMobile && onClose && onClose()}
          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
            isActive('/saved-ideas')
              ? 'bg-primary text-white'
              : 'text-gray-300 hover:bg-gray-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
          </svg>
          {(isExpanded || isMobile) && (
            <span>
              Idées sauvegardées ({ideas.length})
            </span>
          )}
        </Link>

        <Link
          to="/settings"
          onClick={() => isMobile && onClose && onClose()}
          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
            isActive('/settings')
              ? 'bg-primary text-white'
              : 'text-gray-300 hover:bg-gray-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {(isExpanded || isMobile) && <span>Paramètres</span>}
        </Link>
      </nav>

      {/* Logout Button */}
      {(isExpanded || isMobile) && onLogout && (
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={onLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition font-semibold"
          >
            Déconnexion
          </button>
        </div>
      )}

      {/* Footer */}
      {(isExpanded || isMobile) && (
        <div className="p-4 border-t border-gray-800 text-xs text-gray-400">
          <p>© 2026 ThinkUp</p>
        </div>
      )}
    </div>
  );
}
