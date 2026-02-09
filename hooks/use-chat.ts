'use client';

import { useState, useCallback } from 'react';
import { ChatMessage, ChatImage } from '@/types/chat';
import { Question } from '@/types/question';

interface UseChatOptions {
  systemPrompt: string;
  onQuestionReceived?: (question: Question) => void;
}

export function useChat({ systemPrompt, onQuestionReceived }: UseChatOptions) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSuggestions, setCurrentSuggestions] = useState<string[]>([]);

  const extractQuestionFromMessage = (content: string): { cleanContent: string; question?: Question } => {
    const questionRegex = /```question\s*([\s\S]*?)```/;
    const match = content.match(questionRegex);

    if (match) {
      try {
        const question = JSON.parse(match[1].trim()) as Question;
        const cleanContent = content.replace(questionRegex, '').trim();
        return { cleanContent, question };
      } catch (e) {
        console.error('Failed to parse question:', e);
      }
    }

    return { cleanContent: content };
  };

  const extractSuggestionsFromMessage = (content: string): { cleanContent: string; suggestions: string[] } => {
    const suggestionsRegex = /```suggestions\s*([\s\S]*?)```/;
    const match = content.match(suggestionsRegex);

    if (match) {
      try {
        const suggestions = JSON.parse(match[1].trim()) as string[];
        const cleanContent = content.replace(suggestionsRegex, '').trim();
        return { cleanContent, suggestions };
      } catch (e) {
        console.error('Failed to parse suggestions:', e);
      }
    }

    return { cleanContent: content, suggestions: [] };
  };

  const extractImagesFromMessage = (content: string): { cleanContent: string; images: ChatImage[] } => {
    // Try multiple regex patterns to handle different markdown formats
    const patterns = [
      /```images\s*([\s\S]*?)```/,      // Standard format
      /```json\s*images\s*([\s\S]*?)```/, // With json language specifier
      /~~~images\s*([\s\S]*?)~~~/,       // Alternative markdown syntax
    ];

    for (const regex of patterns) {
      const match = content.match(regex);
      if (match) {
        try {
          console.log('✅ Found images block with pattern:', regex.source);
          console.log('📦 Raw images block:', match[1].trim());

          const images = JSON.parse(match[1].trim()) as ChatImage[];
          console.log('🖼️ Parsed', images.length, 'images:', images);

          const cleanContent = content.replace(regex, '').trim();
          return { cleanContent, images };
        } catch (e) {
          console.error('❌ Failed to parse images JSON:', e);
          console.error('📄 Raw block content:', match[1]);
        }
      }
    }

    console.log('ℹ️ No images block found in message');
    return { cleanContent: content, images: [] };
  };

  const sendMessage = useCallback(
    async (content: string) => {
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);
      setCurrentSuggestions([]);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: [...messages, { role: 'user', content }],
            systemPrompt,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to get response');
        }

        const data = await response.json();

        // Extract question first
        let processedContent = data.message;
        let question: Question | undefined;
        const questionResult = extractQuestionFromMessage(processedContent);
        if (questionResult.question) {
          question = questionResult.question;
          processedContent = questionResult.cleanContent;
        }

        // Then extract images
        let images: ChatImage[] = [];
        const imagesResult = extractImagesFromMessage(processedContent);
        if (imagesResult.images.length > 0) {
          images = imagesResult.images;
          processedContent = imagesResult.cleanContent;
        }

        // Then extract suggestions
        const suggestionsResult = extractSuggestionsFromMessage(processedContent);
        const cleanContent = suggestionsResult.cleanContent;
        const suggestions = suggestionsResult.suggestions;

        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: 'assistant',
          content: cleanContent,
          timestamp: new Date(),
          question,
          images: images.length > 0 ? images : undefined,
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setCurrentSuggestions(suggestions);

        if (question && onQuestionReceived) {
          onQuestionReceived(question);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An error occurred';
        setError(errorMessage);
        console.error('Chat error:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, systemPrompt, onQuestionReceived]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
    setCurrentSuggestions([]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    currentSuggestions,
  };
}
