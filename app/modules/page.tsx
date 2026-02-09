'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MODULES } from '@/data/modules';
import { ProgressManager } from '@/lib/storage/progress-manager';
import { ModuleProgress } from '@/types/module';

export default function ModulesPage() {
  const [moduleProgress, setModuleProgress] = useState<Record<string, ModuleProgress>>({});

  useEffect(() => {
    const progress = ProgressManager.getAllModuleProgress();
    setModuleProgress(progress);
  }, []);

  const getProgressPercentage = (moduleId: string): number => {
    const progress = moduleProgress[moduleId];
    if (!progress || progress.totalLessons === 0) return 0;
    return (progress.completedLessons / progress.totalLessons) * 100;
  };

  return (
    <div className="max-w-6xl mx-auto h-full overflow-y-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Learning Modules</h1>
        <p className="text-lg text-muted-foreground">
          Complete all 11 modules to master 6th-7th grade chemistry
        </p>
      </div>

      <div className="grid gap-6">
        {MODULES.map((module) => {
          const progress = getProgressPercentage(module.id);
          const isCompleted = moduleProgress[module.id]?.completed || false;

          return (
            <Card key={module.id} className={isCompleted ? 'border-green-500' : ''}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">Module {module.order}</Badge>
                      {isCompleted && <Badge variant="default">Completed</Badge>}
                    </div>
                    <CardTitle className="mb-2">{module.title}</CardTitle>
                    <CardDescription>{module.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold mb-2">Topics:</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        {module.topics.slice(0, 3).map((topic, i) => (
                          <li key={i}>• {topic}</li>
                        ))}
                        {module.topics.length > 3 && (
                          <li className="text-xs italic">
                            +{module.topics.length - 3} more...
                          </li>
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">You will learn to:</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        {module.objectives.slice(0, 2).map((obj, i) => (
                          <li key={i}>• {obj}</li>
                        ))}
                        {module.objectives.length > 2 && (
                          <li className="text-xs italic">
                            +{module.objectives.length - 2} more...
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm text-muted-foreground">
                      Estimated time: {module.estimatedTime}
                    </span>
                    <Link href={`/modules/${module.id}`}>
                      <Button>
                        {isCompleted ? 'Review' : progress > 0 ? 'Continue' : 'Start'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
