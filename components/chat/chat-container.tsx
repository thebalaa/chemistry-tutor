'use client';

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChatMessage } from './chat-message';
import { ChatInput } from './chat-input';
import { TypingIndicator } from './typing-indicator';
import { SuggestedReplies } from './suggested-replies';
import { useChat } from '@/hooks/use-chat';
import { Question } from '@/types/question';

interface ChatContainerProps {
  moduleTitle: string;
  systemPrompt: string;
  initialSuggestions?: string[];
  onQuestionAnswer?: (questionId: string, answer: any, correct: boolean) => void;
}

export function ChatContainer({
  moduleTitle,
  systemPrompt,
  initialSuggestions = [
    "What will we learn today?",
    "Let's start with the basics",
    "I have a question",
    "Show me something interesting"
  ],
  onQuestionAnswer,
}: ChatContainerProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const { messages, isLoading, error, sendMessage, currentSuggestions } = useChat({
    systemPrompt,
    onQuestionReceived: (question: Question) => {
      console.log('Question received:', question);
    },
  });

  // Scroll to absolute bottom
  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      // Use requestAnimationFrame to ensure DOM is fully updated
      requestAnimationFrame(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
        }
      });
    }
  };

  // Auto-scroll when content changes
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, currentSuggestions]);

  useEffect(() => {
    if (messages.length > 0 && !hasStarted) {
      setHasStarted(true);
    }
  }, [messages, hasStarted]);

  const handleAnswerSubmit = (questionId: string, answer: any) => {
    const answerText = typeof answer === 'object' ? JSON.stringify(answer) : String(answer);
    sendMessage(`My answer: ${answerText}`);

    if (onQuestionAnswer) {
      onQuestionAnswer(questionId, answer, true);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  return (
    <Card className="h-full flex flex-col border-2 shadow-lg">
      {/* Fixed header */}
      <CardHeader className="flex-none border-b bg-gradient-to-r from-primary/5 to-primary/10 py-3">
        <CardTitle className="text-lg font-bold">{moduleTitle}</CardTitle>
      </CardHeader>

      {/* Scrollable content area */}
      <CardContent className="flex-1 flex flex-col p-0 min-h-0">
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="px-6 py-4">
            {messages.length === 0 && !hasStarted && (
              <div className="space-y-6">
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">🧪</div>
                  <h2 className="text-xl font-bold mb-2">Welcome to {moduleTitle}!</h2>
                  <p className="text-muted-foreground mb-6">
                    Your AI tutor will guide you through questions. Choose a prompt to begin:
                  </p>
                </div>
                <SuggestedReplies
                  suggestions={initialSuggestions}
                  onSelect={handleSuggestionClick}
                  disabled={isLoading}
                />
              </div>
            )}

            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                onAnswerSubmit={handleAnswerSubmit}
              />
            ))}

            {isLoading && <TypingIndicator />}

            {error && (
              <div className="bg-destructive/10 text-destructive rounded-lg px-4 py-3 mb-4 border-2 border-destructive/20">
                <p className="text-sm font-medium">Error: {error}</p>
              </div>
            )}

            {!isLoading && currentSuggestions.length > 0 && messages.length > 0 && (
              <SuggestedReplies
                suggestions={currentSuggestions}
                onSelect={handleSuggestionClick}
                disabled={isLoading}
              />
            )}
          </div>
        </div>

        {/* Fixed input at bottom */}
        <div className="flex-none border-t p-4 bg-muted/20">
          <ChatInput
            onSend={sendMessage}
            disabled={isLoading}
            placeholder="Type your response or use suggested replies..."
          />
          <div className="mt-2 text-center text-xs text-muted-foreground">
            💾 Progress auto-saved
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
