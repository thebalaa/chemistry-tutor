'use client';

import { useState } from 'react';
import { MultipleChoiceQuestion as MultipleChoiceType } from '@/types/question';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MultipleChoiceProps {
  question: MultipleChoiceType;
  onSubmit: (answer: number) => void;
}

export function MultipleChoiceQuestion({ question, onSubmit }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true);
      onSubmit(selected);
    }
  };

  const isCorrect = submitted && selected === question.correctAnswer;
  const isIncorrect = submitted && selected !== question.correctAnswer;

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !submitted && setSelected(index)}
              disabled={submitted}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                selected === index
                  ? submitted
                    ? index === question.correctAnswer
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-primary bg-primary/5'
                  : submitted && index === question.correctAnswer
                  ? 'border-green-500 bg-green-50'
                  : 'border-border hover:border-primary/50'
              } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selected === index
                      ? 'border-primary bg-primary'
                      : 'border-border'
                  }`}
                >
                  {selected === index && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span>{option}</span>
              </div>
            </button>
          ))}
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
