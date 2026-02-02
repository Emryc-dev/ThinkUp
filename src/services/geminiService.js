import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error('❌ VITE_GEMINI_API_KEY est undefined! Redémarre le serveur de développement.');
}

const genAI = new GoogleGenerativeAI(apiKey || 'YOUR_API_KEY');

export async function generateProjectIdea(projectType, domain, difficulty, technologies) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Tu es un expert en informatique et tu aides les étudiants développeurs à trouver des idées de projets. 
    
Génère une idée de projet créative et réalisable avec les paramètres suivants:
- Type de projet: ${projectType}
- Domaine: ${domain}
- Niveau de difficulté: ${difficulty}
- Technologies suggérées: ${technologies}

Réponds au format JSON avec la structure suivante:
{
  "title": "Titre du projet",
  "description": "Description détaillée du projet (3-4 phrases)",
  "objectives": ["Objectif 1", "Objectif 2", "Objectif 3"],
  "features": ["Fonctionnalité 1", "Fonctionnalité 2", "Fonctionnalité 3"],
  "estimatedTime": "Temps estimé (ex: 2-3 semaines)",
  "requiredSkills": ["Compétence 1", "Compétence 2"],
  "resources": ["Ressource 1", "Ressource 2"]
}

Assure-toi que le projet est approprié pour le niveau ${difficulty} et utilise les technologies mentionnées.`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Extraire le JSON de la réponse
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return {
      title: "Erreur de parsing",
      description: responseText
    };
  } catch (error) {
    console.error('Erreur lors de la génération:', error);    
    // Amélioratio du message d'erreur pour quota dépassé
    if (error.message && error.message.includes('429')) {
      throw new Error('⏳ Quota gratuit Gemini dépassé. Réessaie demain ou crée un nouveau compte Google pour une nouvelle clé API.');
    }
    if (error.message && error.message.includes('401')) {
      throw new Error('❌ Clé API Gemini invalide. Vérifiez le fichier .env.local');
    }
        throw error;
  }
}
