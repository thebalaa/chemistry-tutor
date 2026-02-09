'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getModuleById } from '@/data/modules';
import { ProgressManager } from '@/lib/storage/progress-manager';
import { ModuleProgress } from '@/types/module';

export default function ModulePage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = use(params);
  const router = useRouter();
  const module = getModuleById(moduleId);

  const [progress, setProgress] = useState<ModuleProgress | null>(null);

  useEffect(() => {
    if (module) {
      const moduleProgress = ProgressManager.getModuleProgress(moduleId);
      setProgress(moduleProgress);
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

  return (
    <div className="max-w-4xl mx-auto h-full overflow-y-auto py-8">
      <div className="mb-6">
        <Link href="/modules">
          <Button variant="ghost" size="sm">
            ← Back to Modules
          </Button>
        </Link>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline">Module {module.order}</Badge>
            {progress?.completed && <Badge>Completed</Badge>}
          </div>
          <CardTitle className="text-3xl">{module.title}</CardTitle>
          <CardDescription className="text-base">{module.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">Learning Objectives</h3>
            <ul className="space-y-2">
              {module.objectives.map((objective, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Topics Covered</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {module.topics.map((topic, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Badge variant="secondary">{i + 1}</Badge>
                  <span className="text-sm">{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {module.prerequisites && module.prerequisites.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Prerequisites</h3>
              <p className="text-sm text-muted-foreground">
                You should complete these modules first:
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {module.prerequisites.map((prereqId) => {
                  const prereq = getModuleById(prereqId);
                  return prereq ? (
                    <Badge key={prereqId} variant="outline">
                      {prereq.title}
                    </Badge>
                  ) : null;
                })}
              </div>
            </div>
          )}

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Estimated time: {module.estimatedTime}
                </p>
                {progress && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Mastered concepts: {progress.masteredConcepts.length}
                  </p>
                )}
              </div>
              <Link href={`/modules/${moduleId}/lesson`}>
                <Button size="lg">
                  {progress?.completed
                    ? 'Review Lesson'
                    : progress?.completedLessons
                    ? 'Continue Lesson'
                    : 'Start Lesson'}
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>How This Works</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              <span>
                <strong>Interactive Dialogue:</strong> Engage in a Socratic conversation with
                your AI tutor. Instead of lectures, you'll discover concepts through guided
                questions.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              <span>
                <strong>Answer Questions:</strong> Throughout the lesson, you'll answer
                different types of questions to test your understanding.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              <span>
                <strong>Track Progress:</strong> Your answers are saved, and you'll earn
                achievements as you master concepts.
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
