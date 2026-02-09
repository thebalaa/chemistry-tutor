'use client';

import { Button } from '@/components/ui/button';

interface SuggestedRepliesProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  disabled?: boolean;
}

export function SuggestedReplies({ suggestions, onSelect, disabled }: SuggestedRepliesProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-4 space-y-2">
      <p className="text-xs font-medium text-muted-foreground">Quick replies:</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => onSelect(suggestion)}
            disabled={disabled}
            className="text-sm border-2 hover:border-primary hover:bg-primary/5 transition-all"
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </div>
  );
}
