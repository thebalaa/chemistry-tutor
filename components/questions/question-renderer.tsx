import { Question } from '@/types/question';
import { MultipleChoiceQuestion as MultipleChoice } from './multiple-choice';
import { FillInBlankQuestion as FillInBlank } from './fill-in-blank';
import { MatchingQuestion as Matching } from './matching';
import { TrueFalseQuestion as TrueFalse } from './true-false';
import { OpenEndedQuestion as OpenEnded } from './open-ended';

interface QuestionRendererProps {
  question: Question;
  onSubmit: (answer: any) => void;
}

export function QuestionRenderer({ question, onSubmit }: QuestionRendererProps) {
  switch (question.type) {
    case 'multiple-choice':
      return <MultipleChoice question={question} onSubmit={onSubmit} />;
    case 'fill-in-blank':
      return <FillInBlank question={question} onSubmit={onSubmit} />;
    case 'matching':
      return <Matching question={question} onSubmit={onSubmit} />;
    case 'true-false':
      return <TrueFalse question={question} onSubmit={onSubmit} />;
    case 'open-ended':
      return <OpenEnded question={question} onSubmit={onSubmit} />;
    default:
      return null;
  }
}
