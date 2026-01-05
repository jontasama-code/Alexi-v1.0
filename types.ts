
export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string;
}

export enum AppTab {
  CHAT = 'chat',
  VISION = 'vision',
  AUDIO = 'audio'
}

export interface AlexiPersona {
  name: string;
  description: string;
  systemInstruction: string;
}
