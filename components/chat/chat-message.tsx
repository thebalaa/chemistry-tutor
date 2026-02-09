import { ChatMessage as ChatMessageType } from '@/types/chat';
import { QuestionRenderer } from '@/components/questions/question-renderer';
import { ChatImages } from './chat-images';

interface ChatMessageProps {
  message: ChatMessageType;
  onAnswerSubmit?: (questionId: string, answer: any) => void;
}

export function ChatMessage({ message, onAnswerSubmit }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted'
          }`}
        >
          <div className="text-sm whitespace-pre-wrap">{message.content}</div>
        </div>

        {message.images && message.images.length > 0 && (
          <div className="mt-3">
            <ChatImages images={message.images} />
          </div>
        )}

        {message.question && (
          <div className="mt-3">
            <QuestionRenderer
              question={message.question}
              onSubmit={(answer) => {
                if (onAnswerSubmit) {
                  onAnswerSubmit(message.question!.id, answer);
                }
              }}
            />
          </div>
        )}

        <div className="text-xs text-muted-foreground mt-1 px-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </div>
  );
}
