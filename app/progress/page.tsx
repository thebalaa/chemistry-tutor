'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ProgressManager } from '@/lib/storage/progress-manager';
import { MODULES, getModuleById } from '@/data/modules';
import { UserStats } from '@/types/progress';
import { ModuleProgress } from '@/types/module';

export default function ProgressPage() {
  const [stats, setStats] = useState<UserStats>({
    totalQuestionsAnswered: 0,
    correctAnswers: 0,
    currentStreak: 0,
    longestStreak: 0,
    startDate: new Date(),
  });
  const [accuracy, setAccuracy] = useState(0);
  const [moduleProgress, setModuleProgress] = useState<Record<string, ModuleProgress>>({});

  useEffect(() => {
    const userStats = ProgressManager.getStats();
    const userAccuracy = ProgressManager.getAccuracy();
    const progress = ProgressManager.getAllModuleProgress();

    setStats(userStats);
    setAccuracy(userAccuracy);
    setModuleProgress(progress);
  }, []);

  const completedModules = Object.values(moduleProgress).filter((p) => p.completed).length;
  const totalProgress = (completedModules / MODULES.length) * 100;

  return (
    <div className="max-w-6xl mx-auto h-full overflow-y-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Your Progress</h1>
        <p className="text-lg text-muted-foreground">
          Track your learning journey through chemistry
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">
              {Math.round(totalProgress)}%
            </div>
            <Progress value={totalProgress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {completedModules} of {MODULES.length} modules completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Questions Answered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalQuestionsAnswered}</div>
            <p className="text-xs text-muted-foreground mt-2">
              {stats.correctAnswers} correct
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Accuracy Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{accuracy.toFixed(1)}%</div>
            <Progress value={accuracy} className="h-2 mt-2" />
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
            <p className="text-xs text-muted-foreground mt-2">
              Longest: {stats.longestStreak}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Module Progress</CardTitle>
          <CardDescription>Your progress through each learning module</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {MODULES.map((module) => {
              const progress = moduleProgress[module.id];
              const percentage = progress
                ? (progress.completedLessons / (progress.totalLessons || 1)) * 100
                : 0;
              const isCompleted = progress?.completed || false;

              return (
                <div key={module.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="w-16 justify-center">
                        #{module.order}
                      </Badge>
                      <div>
                        <p className="font-medium">{module.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {progress?.masteredConcepts.length || 0} concepts mastered
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {isCompleted ? (
                        <Badge variant="default">Completed</Badge>
                      ) : percentage > 0 ? (
                        <Badge variant="secondary">In Progress</Badge>
                      ) : (
                        <Badge variant="outline">Not Started</Badge>
                      )}
                      <Link href={`/modules/${module.id}`}>
                        <Button variant="ghost" size="sm">
                          {percentage > 0 ? 'Continue' : 'Start'}
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Learning Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Member since</span>
              <span className="font-medium">
                {stats.startDate
                  ? new Date(stats.startDate).toLocaleDateString()
                  : 'Today'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Last active</span>
              <span className="font-medium">
                {stats.lastActiveDate
                  ? new Date(stats.lastActiveDate).toLocaleDateString()
                  : 'Never'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total correct answers</span>
              <span className="font-medium">{stats.correctAnswers}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Longest streak</span>
              <span className="font-medium">{stats.longestStreak}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {completedModules === MODULES.length ? (
              <div className="text-center py-4">
                <p className="text-lg font-semibold mb-2">
                  Congratulations! 🎉
                </p>
                <p className="text-sm text-muted-foreground">
                  You've completed all modules. Keep reviewing to maintain your knowledge!
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-3">
                  Continue your learning journey:
                </p>
                {MODULES.filter(
                  (m) => !moduleProgress[m.id]?.completed
                )
                  .slice(0, 3)
                  .map((module) => (
                    <Link key={module.id} href={`/modules/${module.id}`}>
                      <Button variant="outline" className="w-full justify-start">
                        <Badge variant="outline" className="mr-2">
                          #{module.order}
                        </Badge>
                        {module.title}
                      </Button>
                    </Link>
                  ))}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Button
          variant="destructive"
          onClick={() => {
            if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
              ProgressManager.resetProgress();
              window.location.reload();
            }
          }}
        >
          Reset All Progress
        </Button>
      </div>
    </div>
  );
}
