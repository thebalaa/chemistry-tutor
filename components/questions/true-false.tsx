'use client';

import { useState } from 'react';
import { TrueFalseQuestion as TrueFalseType } from '@/types/question';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface TrueFalseProps {
  question: TrueFalseType;
  onSubmit: (answer: boolean) => void;
}

export function TrueFalseQuestion({ question, onSubmit }: TrueFalseProps) {
  const [selected, setSelected] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true);
      onSubmit(selected);
    }
  };

  const isCorrect = submitted && selected === question.correctAnswer;

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {question.statement}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => !submitted && setSelected(true)}
            disabled={submitted}
            className={`px-6 py-4 rounded-lg border-2 font-medium transition-colors ${
              selected === true
                ? submitted
                  ? question.correctAnswer === true
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-primary bg-primary/5'
                : submitted && question.correctAnswer === true
                ? 'border-green-500 bg-green-50'
                : 'border-border hover:border-primary/50'
            } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            True
          </button>
          <button
            onClick={() => !submitted && setSelected(false)}
            disabled={submitted}
            className={`px-6 py-4 rounded-lg border-2 font-medium transition-colors ${
              selected === false
                ? submitted
                  ? question.correctAnswer === false
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-primary bg-primary/5'
                : submitted && question.correctAnswer === false
                ? 'border-green-500 bg-green-50'
                : 'border-border hover:border-primary/50'
            } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
          >
            False
          </button>
        </div>

        {!submitted && (
          <Button
            onClick={handleSubmit}
            disabled={selected === null}
            className="w-full"
          >
            Submit Answer
          </Button>
        )}

        {submitted && (
          <div
            className={`rounded-lg p-4 ${
              isCorrect
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <p className="font-medium mb-2">
              {isCorrect ? '✓ Correct!' : '✗ Not quite right'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
