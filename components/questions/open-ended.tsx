'use client';

import { useState } from 'react';
import { OpenEndedQuestion as OpenEndedType } from '@/types/question';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface OpenEndedProps {
  question: OpenEndedType;
  onSubmit: (answer: string) => void;
}

export function OpenEndedQuestion({ question, onSubmit }: OpenEndedProps) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (answer.trim()) {
      setSubmitted(true);
      onSubmit(answer);
    }
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={submitted}
          placeholder="Type your answer here..."
          className="min-h-[120px]"
        />

        {!submitted && (
          <Button
            onClick={handleSubmit}
            disabled={!answer.trim()}
            className="w-full"
          >
            Submit Answer
          </Button>
        )}

        {submitted && (
          <div className="rounded-lg p-4 bg-blue-50 border border-blue-200">
            <p className="font-medium mb-2">Answer submitted!</p>
            <p className="text-sm mb-3">
              Your tutor will review your response and provide feedback.
            </p>
            <div className="text-sm">
              <p className="font-medium mb-1">Sample answer:</p>
              <p className="text-muted-foreground italic">{question.sampleAnswer}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
