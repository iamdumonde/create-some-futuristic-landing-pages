export enum Phase {
  INITIATION = 'INITIATION', // Landing
  SCAN = 'SCAN', // User input/analysis
  REVELATION = 'REVELATION', // Services display
  COMMUNION = 'COMMUNION', // Chat with Entity
  TRANSMISSION = 'TRANSMISSION' // Contact form
}

export interface ServiceModule {
  id: string;
  alienName: string;
  humanName: string;
  description: string;
  features: string[];
  techStack: string[];
  icon: string;
}

export interface ScanResult {
  archetype: string;
  resonance: number;
  description: string;
}

export interface Message {
  id: string;
  sender: 'USER' | 'ENTITY';
  text: string;
  timestamp: number;
}