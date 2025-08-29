
export enum Language {
  EN = 'en',
  AR = 'ar',
}

export interface Document {
  id: string;
  name: string;
  content: string;
  version: string;
  tags: string[];
  uploadedAt: Date;
}

export type Sender = 'user' | 'ai';

export interface ChatMessage {
  id: string;
  sender: Sender;
  text: string;
  references?: string[];
}
