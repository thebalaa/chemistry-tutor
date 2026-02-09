'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ProgressManager } from '@/lib/storage/progress-manager';

export default function Home() {
  const [stats, setStats] = useState({
    totalQuestionsAnswered: 0,
    correctAnswers: 0,
    currentStreak: 0,
    accuracy: 0,
  });

  useEffect(() => {
    const userStats = ProgressManager.getStats();
    const accuracy = ProgressManager.getAccuracy();

    setStats({
      totalQuestionsAnswered: userStats.totalQuestionsAnswered,
      correctAnswers: userStats.correctAnswers,
      currentStreak: userStats.currentStreak,
      accuracy,
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto h-full overflow-y-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome to Chemistry Tutor</h1>
        <p className="text-lg text-muted-foreground">
          Learn chemistry through interactive Socratic lessons designed for 6th-7th grade students
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Questions Answered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalQuestionsAnswered}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.accuracy.toFixed(1)}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Current Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.currentStreak}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Correct Answers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.correctAnswers}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>
              Begin your chemistry learning journey
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">How it works:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>Choose a module to study</li>
                <li>Engage in Socratic conversations with AI</li>
                <li>Answer questions to test your understanding</li>
                <li>Track your progress and master concepts</li>
              </ul>
            </div>
            <Link href="/modules">
              <Button className="w-full">Browse Modules</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Learning Approach</CardTitle>
            <CardDescription>
              The Socratic method of teaching
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Our AI tutor uses the Socratic method - instead of lecturing, it guides you
                to discover concepts through thoughtful questions and dialogue.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Interactive</Badge>
                <Badge variant="secondary">Question-driven</Badge>
                <Badge variant="secondary">Personalized</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>11 Curriculum Modules</CardTitle>
          <CardDescription>
            Complete chemistry course for middle school students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 md:grid-cols-2">
            {[
              'Lab Safety & Scientific Method',
              'What is Matter?',
              'Atoms & Elements',
              'The Periodic Table',
              'States of Matter',
              'Physical vs Chemical Changes',
              'Mixtures & Solutions',
              'Acids & Bases',
              'Energy in Chemistry',
              'Simple Chemical Reactions',
              'Chemistry in the Real World',
            ].map((module, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <Badge variant="outline">{index + 1}</Badge>
                <span>{module}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
