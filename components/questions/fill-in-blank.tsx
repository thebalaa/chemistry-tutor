'use client';

import { useState } from 'react';
import { FillInBlankQuestion as FillInBlankType } from '@/types/question';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FillInBlankProps {
  question: FillInBlankType;
  onSubmit: (answer: string[]) => void;
}

export function FillInBlankQuestion({ question, onSubmit }: FillInBlankProps) {
  const [answers, setAnswers] = useState<string[]>(Array(question.blanks).fill(''));
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmit(answers);
  };

  const checkAnswer = (blankIndex: number): boolean => {
    const userAnswer = answers[blankIndex].trim().toLowerCase();
    const acceptableAnswers = question.acceptableAnswers[blankIndex].map(a =>
      a.toLowerCase()
    );
    return acceptableAnswers.includes(userAnswer);
  };

  const allCorrect = submitted && answers.every((_, i) => checkAnswer(i));
  const hasWrong = submitted && answers.some((_, i) => !checkAnswer(i));

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          {Array.from({ length: question.blanks }).map((_, index) => (
            <div key={index}>
              <label className="text-sm text-muted-foreground mb-1 block">
                Blank {index + 1}
              </label>
              <Input
                value={answers[index]}
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[index] = e.target.value;
                  setAnswers(newAnswers);
                }}
                disabled={submitted}
                className={
                  submitted
                    ? checkAnswer(index)
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : ''
                }
              />
            </div>
          ))}
        </div>

        {!submitted && (
          <Button
            onClick={handleSubmit}
            disabled={answers.some((a) => !a.trim())}
            className="w-full"
          >
            Submit Answer
          </Button>
        )}

        {submitted && (
          <div
            className={`rounded-lg p-4 ${
              allCorrect
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <p className="font-medium mb-2">
              {allCorrect ? '✓ Correct!' : '✗ Not quite right'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
