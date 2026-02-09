'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChatContainer } from '@/components/chat/chat-container';
import { TopicSidebar } from '@/components/chat/topic-sidebar';
import { getModuleById } from '@/data/modules';
import { ProgressManager } from '@/lib/storage/progress-manager';
import { SOCRATIC_SYSTEM_PROMPT, getModulePrompt } from '@/lib/prompts/system-prompt';

export default function LessonPage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = use(params);
  const module = getModuleById(moduleId);

  const [systemPrompt, setSystemPrompt] = useState('');

  useEffect(() => {
    if (module) {
      const moduleSpecificPrompt = getModulePrompt(module.title, module.topics);
      const fullPrompt = SOCRATIC_SYSTEM_PROMPT + '\n\n' + moduleSpecificPrompt;
      setSystemPrompt(fullPrompt);

      // Initialize module progress if it doesn't exist
      const progress = ProgressManager.getModuleProgress(moduleId);
      if (!progress) {
        ProgressManager.updateModuleProgress(moduleId, {
          moduleId,
          completedLessons: 0,
          totalLessons: 1,
          masteredConcepts: [],
          completed: false,
        });
      }
    }
  }, [moduleId, module]);

  if (!module) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Module not found</h1>
        <Link href="/modules">
          <Button>Back to Modules</Button>
        </Link>
      </div>
    );
  }

  const handleQuestionAnswer = (questionId: string, answer: any, correct: boolean) => {
    ProgressManager.recordQuestionAttempt({
      questionId,
      answer,
      correct,
      timestamp: new Date(),
    });

    // Update module progress
    if (correct) {
      const progress = ProgressManager.getModuleProgress(moduleId);
      if (progress && !progress.masteredConcepts.includes(questionId)) {
        ProgressManager.updateModuleProgress(moduleId, {
          masteredConcepts: [...progress.masteredConcepts, questionId],
        });
      }
    }
  };

  // Generate module-specific initial suggestions
  const initialSuggestions = module.topics.slice(0, 3).map(topic =>
    `Tell me about ${topic.toLowerCase()}`
  ).concat(['I have a question about this module']);

  return (
    <div className="h-full flex flex-col max-w-[1600px] mx-auto">
      {/* Compact header */}
      <div className="flex-none py-2">
        <Link href={`/modules/${moduleId}`}>
          <Button variant="ghost" size="sm" className="font-semibold h-8">
            ← Back
          </Button>
        </Link>
      </div>

      {/* Main content area - fills remaining space */}
      <div className="flex-1 flex gap-4 overflow-hidden min-h-0">
        {/* Sidebar - scrollable if needed */}
        <div className="flex-none w-80 overflow-y-auto">
          <TopicSidebar
            moduleTitle={module.title}
            topics={module.topics}
            objectives={module.objectives}
          />
        </div>

        {/* Main Chat Area - fills remaining space */}
        <div className="flex-1 min-w-0">
          <ChatContainer
            moduleTitle={module.title}
            systemPrompt={systemPrompt}
            initialSuggestions={initialSuggestions}
            onQuestionAnswer={handleQuestionAnswer}
          />
        </div>
      </div>
    </div>
  );
}
