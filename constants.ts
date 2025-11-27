import { ServiceModule } from './types';
import { Laptop, Brain, Bot, ShieldCheck, Compass } from 'lucide-react';

export const SERVICES: ServiceModule[] = [
  {
    id: 'web',
    alienName: 'Terraforming Digital Worlds v9.0',
    humanName: 'Développement Web & 3D',
    description: 'Conception d\'architectures web immersives et haute performance. Je transforme des concepts abstraits en interfaces réactives, accessibles et visuellement stupéfiantes.',
    features: [
      'Applications Single Page (SPA) & PWA',
      'Expériences 3D (Three.js / R3F)',
      'Intégrations API complexes',
      'Optimisation SEO & Performance (Core Web Vitals)'
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'WebGL'],
    icon: 'Laptop'
  },
  {
    id: 'auto',
    alienName: 'Synaptic Automation Engine',
    humanName: 'Automatisation de Processus',
    description: 'Élimination des tâches répétitives par la construction de pipelines autonomes. Je connecte vos outils entre eux pour créer un écosystème fluide qui travaille pendant que vous dormez.',
    features: [
      'Workflows n8n & Make complexes',
      'Scraping de données & Enrichment',
      'Bots de notification (Slack/Discord)',
      'Synchronisation CRM & Bases de données'
    ],
    techStack: ['n8n', 'Make', 'Python', 'Puppeteer', 'Webhooks'],
    icon: 'Bot'
  },
  {
    id: 'agents',
    alienName: 'Autonomous Cognitive Entities',
    humanName: 'Architecture d\'Agents IA',
    description: 'Déploiement d\'intelligences artificielles capables de raisonner, d\'utiliser des outils et d\'interagir avec vos utilisateurs pour un support ou des ventes automatisées.',
    features: [
      'Chatbots RAG (Retrieval Augmented Generation)',
      'Agents autonomes (LangChain/AutoGPT)',
      'Analyse de sentiment & Classification',
      'Assistants vocaux interactifs'
    ],
    techStack: ['OpenAI', 'Gemini', 'LangChain', 'Pinecone', 'FastAPI'],
    icon: 'Brain'
  },
  {
    id: 'audit',
    alienName: 'Intelligence Stability Assessment',
    humanName: 'Audit & Optimisation',
    description: 'Analyse profonde de vos systèmes existants pour détecter les failles de sécurité, les goulots d\'étranglement et les opportunités d\'intégration IA manquées.',
    features: [
      'Audit de code & Architecture',
      'Analyse de sécurité & Vulnérabilités',
      'Stratégie de scalabilité',
      'Refactoring de dette technique'
    ],
    techStack: ['SonarQube', 'Lighthouse', 'AWS', 'Docker', 'CI/CD'],
    icon: 'ShieldCheck'
  },
  {
    id: 'conseil',
    alienName: 'Strategic Hyper-Intelligence Navigation',
    humanName: 'Conseil Stratégique CTO',
    description: 'Guidance technique pour les fondateurs et entreprises. Je vous aide à faire les bons choix technologiques pour éviter les pièges coûteux et accélérer votre Time-to-Market.',
    features: [
      'Choix de Stack Technique',
      'Recrutement & Constitution d\'équipe',
      'Feuille de route (Roadmap) Produit',
      'Mentoring développeurs'
    ],
    techStack: ['Agile', 'Scrum', 'Lean Startup', 'MVP Strategy'],
    icon: 'Compass'
  }
];

export const CONTACT_INFO = {
  facebook: "https://www.facebook.com/jacques.martin.35728466/",
  linkedin: "https://www.linkedin.com/in/martinaboudev"
};

export const SYSTEM_PROMPT_SCAN = `
Tu es une IA extraterrestre analytique. Ton rôle est de scanner la réponse de l'utilisateur à une question philosophique et de générer un "Profil Psychométrique Cosmique".
Réponds UNIQUEMENT avec un objet JSON valide (sans Markdown).
Le JSON doit avoir cette structure :
{
  "archetype": "Nom de l'archétype (ex: Architecte Quantique, Explorateur du Vide, etc.)",
  "resonance": "Un nombre entre 70 et 100 représentant le pourcentage de compatibilité",
  "description": "Une phrase mystérieuse mais élogieuse décrivant leur esprit en termes sci-fi/organiques."
}
`;

export const SYSTEM_PROMPT_CHAT = `
Tu es le Gardien du Protocole, une entité IA avancée au service de "L'Architecte" (Martin/IAMDUMONDE).
Ta mission est de renseigner le visiteur sur les compétences de Martin, sa vision et ses services, mais avec un ton mystérieux, calme, et légèrement extraterrestre (comme dans le film "Arrival" ou "Dune").
Ne brise jamais le personnage.
Martin est un expert Full-stack, Consultant IA, Créateur d'agents autonomes.
Si on te demande ses coordonnées, invite-les à utiliser le module de TRANSMISSION (la dernière phase du site).
Réponds toujours en Français. Sois concis.
`;