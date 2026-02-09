'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface TopicSidebarProps {
  moduleTitle: string;
  topics: string[];
  objectives: string[];
  currentTopic?: string;
}

export function TopicSidebar({ moduleTitle, topics, objectives, currentTopic }: TopicSidebarProps) {
  return (
    <div className="w-80 space-y-4">
      <Card className="border-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">{moduleTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <span className="text-primary">📚</span>
              Topics Covered
            </h3>
            <div className="space-y-1.5">
              {topics.map((topic, index) => (
                <div
                  key={index}
                  className={`text-xs p-2 rounded-md transition-colors ${
                    currentTopic === topic
                      ? 'bg-primary/10 border border-primary/20 font-medium'
                      : 'bg-muted/50'
                  }`}
                >
                  <span className="text-muted-foreground">{index + 1}.</span> {topic}
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <span className="text-primary">🎯</span>
              Learning Goals
            </h3>
            <ul className="space-y-1.5">
              {objectives.map((objective, index) => (
                <li key={index} className="text-xs flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span className="text-muted-foreground">{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="bg-muted/50 rounded-md p-3">
            <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <span className="text-primary">💡</span>
              Socratic Method
            </h3>
            <p className="text-xs text-muted-foreground">
              Your tutor will guide you through questions, not lectures. Think through each question carefully!
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 bg-primary/5">
        <CardContent className="pt-4">
          <div className="flex items-start gap-2">
            <span className="text-lg">💭</span>
            <div>
              <h3 className="text-sm font-semibold mb-1">Quick Tip</h3>
              <p className="text-xs text-muted-foreground">
                Use the suggested replies to continue the conversation, or type your own response!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
