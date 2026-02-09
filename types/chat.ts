import { Question } from './question';

export interface ChatImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  question?: Question; // embedded question in AI message
  images?: ChatImage[]; // embedded images in AI message
}

export interface ChatSession {
  id: string;
  moduleId: string;
  messages: ChatMessage[];
  startedAt: Date;
  lastMessageAt: Date;
  completed: boolean;
}
