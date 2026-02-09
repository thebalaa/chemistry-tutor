import { ChatSession, ChatMessage } from '@/types/chat';
import { getItem, setItem, STORAGE_KEYS } from './storage';

export class SessionManager {
  private static getSessions(): Record<string, ChatSession> {
    const sessions = getItem<Record<string, ChatSession>>(STORAGE_KEYS.CHAT_SESSIONS);
    return sessions || {};
  }

  private static saveSessions(sessions: Record<string, ChatSession>): void {
    setItem(STORAGE_KEYS.CHAT_SESSIONS, sessions);
  }

  static createSession(moduleId: string): ChatSession {
    const sessions = this.getSessions();

    const session: ChatSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      moduleId,
      messages: [],
      startedAt: new Date(),
      lastMessageAt: new Date(),
      completed: false,
    };

    sessions[session.id] = session;
    this.saveSessions(sessions);

    return session;
  }

  static getSession(sessionId: string): ChatSession | null {
    const sessions = this.getSessions();
    return sessions[sessionId] || null;
  }

  static addMessage(sessionId: string, message: ChatMessage): void {
    const sessions = this.getSessions();
    const session = sessions[sessionId];

    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    session.messages.push(message);
    session.lastMessageAt = new Date();

    this.saveSessions(sessions);
  }

  static completeSession(sessionId: string): void {
    const sessions = this.getSessions();
    const session = sessions[sessionId];

    if (session) {
      session.completed = true;
      this.saveSessions(sessions);
    }
  }

  static getModuleSessions(moduleId: string): ChatSession[] {
    const sessions = this.getSessions();
    return Object.values(sessions).filter(s => s.moduleId === moduleId);
  }

  static deleteSession(sessionId: string): void {
    const sessions = this.getSessions();
    delete sessions[sessionId];
    this.saveSessions(sessions);
  }
}
