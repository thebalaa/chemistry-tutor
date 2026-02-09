'use client';

import { useState } from 'react';
import { MatchingQuestion as MatchingType } from '@/types/question';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface MatchingProps {
  question: MatchingType;
  onSubmit: (answer: Record<number, number>) => void;
}

export function MatchingQuestion({ question, onSubmit }: MatchingProps) {
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const shuffledRight = [...question.pairs.map((p, i) => ({ text: p.right, index: i }))]
    .sort(() => Math.random() - 0.5);

  const handleMatch = (leftIndex: number, rightIndex: number) => {
    if (submitted) return;

    setMatches((prev) => {
      const newMatches = { ...prev };
      if (newMatches[leftIndex] === rightIndex) {
        delete newMatches[leftIndex];
      } else {
        newMatches[leftIndex] = rightIndex;
      }
      return newMatches;
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmit(matches);
  };

  const isCorrect = (leftIndex: number): boolean => {
    return matches[leftIndex] === leftIndex;
  };

  const allCorrect = submitted && question.pairs.every((_, i) => isCorrect(i));

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="text-base font-medium">
          {question.question}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Click on items to match them together
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            {question.pairs.map((pair, leftIndex) => (
              <div
                key={leftIndex}
                className={`p-3 rounded-lg border-2 ${
                  submitted
                    ? isCorrect(leftIndex)
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : matches[leftIndex] !== undefined
                    ? 'border-primary bg-primary/5'
                    : 'border-border'
                }`}
              >
                <p className="text-sm font-medium">{pair.left}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {shuffledRight.map(({ text, index }) => (
              <button
                key={index}
                onClick={() => {
                  const leftIndex = Object.keys(matches).length > 0
                    ? Number(Object.keys(matches).find(k => matches[Number(k)] === undefined) || Object.keys(matches)[Object.keys(matches).length - 1])
                    : 0;
                  handleMatch(leftIndex, index);
                }}
                disabled={submitted}
                className={`w-full p-3 rounded-lg border-2 text-left transition-colors ${
                  Object.values(matches).includes(index)
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <p className="text-sm">{text}</p>
              </button>
            ))}
          </div>
        </div>

        {!submitted && (
          <Button
            onClick={handleSubmit}
            disabled={Object.keys(matches).length !== question.pairs.length}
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
              {allCorrect ? '✓ All correct!' : '✗ Some matches are incorrect'}
            </p>
            <p className="text-sm">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
