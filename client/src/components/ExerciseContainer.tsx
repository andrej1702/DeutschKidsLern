import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Check, X, ArrowLeft, ArrowRight, Clock, Lightbulb } from "lucide-react";

interface Exercise {
  id: number;
  sentence: string;
  blankPosition: number;
  correctAnswer: string;
  alternatives?: string[];
  hint?: string;
}

interface ExerciseContainerProps {
  topicTitle: string;
  chapterTitle: string;
  exercises: Exercise[];
  exampleExercise: Exercise;
  exampleAnswer: string;
  exampleExplanation: string;
  onComplete: (results: { exerciseId: number; userAnswer: string; isCorrect: boolean }[]) => void;
  onBack: () => void;
  timerEnabled?: boolean;
  timerSeconds?: number;
}

export default function ExerciseContainer({
  topicTitle,
  chapterTitle,
  exercises,
  exampleExercise,
  exampleAnswer,
  exampleExplanation,
  onComplete,
  onBack,
  timerEnabled = false,
  timerSeconds = 30,
}: ExerciseContainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState<{ exerciseId: number; userAnswer: string; isCorrect: boolean }[]>([]);
  const [showTimer, setShowTimer] = useState(timerEnabled);
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentExercise = exercises[currentIndex];
  const progress = ((currentIndex + 1) / exercises.length) * 100;
  
  const checkAnswer = (answer: string, exercise: Exercise): boolean => {
    const normalizedAnswer = answer.toLowerCase().trim();
    const correctAnswers = [exercise.correctAnswer.toLowerCase()];
    if (exercise.alternatives) {
      correctAnswers.push(...exercise.alternatives.map(a => a.toLowerCase()));
    }
    return correctAnswers.includes(normalizedAnswer);
  };
  
  const isCorrect = checkAnswer(userAnswer, currentExercise);
  
  const getAllCorrectAnswers = (exercise: Exercise): string => {
    const answers = [exercise.correctAnswer];
    if (exercise.alternatives) {
      answers.push(...exercise.alternatives);
    }
    return answers.join(", ");
  };

  useEffect(() => {
    if (showTimer && !isSubmitted) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleSubmit();
            return timerSeconds;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showTimer, isSubmitted, currentIndex]);

  useEffect(() => {
    if (!isSubmitted && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentIndex, isSubmitted]);

  const handleSubmit = () => {
    if (!userAnswer.trim()) return;
    setIsSubmitted(true);
    setResults([...results, {
      exerciseId: currentExercise.id,
      userAnswer: userAnswer.trim(),
      isCorrect,
    }]);
  };

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer("");
      setIsSubmitted(false);
      setTimeLeft(timerSeconds);
    } else {
      onComplete([...results]);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      const prevResult = results.find(r => r.exerciseId === exercises[currentIndex - 1].id);
      setUserAnswer(prevResult?.userAnswer || "");
      setIsSubmitted(!!prevResult);
    }
  };

  const renderSentenceWithBlank = (sentence: string, blankPos: number, answer?: string, showCorrection?: boolean) => {
    const parts = sentence.split("_____");
    return (
      <span className="text-lg leading-relaxed">
        {parts[0]}
        {answer ? (
          <span className={`inline-block min-w-20 px-2 py-1 mx-1 rounded font-medium ${
            showCorrection 
              ? isCorrect 
                ? "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]" 
                : "bg-destructive/15 text-destructive"
              : "bg-primary/10 text-primary"
          }`}>
            {answer}
          </span>
        ) : (
          <Input
            ref={inputRef}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="inline-block w-32 mx-1 h-9 text-center font-medium"
            placeholder="..."
            disabled={isSubmitted}
            data-testid="input-exercise-answer"
          />
        )}
        {parts[1]}
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Button variant="ghost" onClick={onBack} data-testid="button-back">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück
        </Button>
        <div className="flex items-center gap-3">
          <Button
            variant={showTimer ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setShowTimer(!showTimer);
              setTimeLeft(timerSeconds);
            }}
            data-testid="button-toggle-timer"
          >
            <Clock className="w-4 h-4 mr-1" />
            Timer {showTimer ? "aus" : "an"}
          </Button>
          {showTimer && (
            <Badge variant={timeLeft <= 10 ? "destructive" : "secondary"} className="text-sm px-3" data-testid="badge-timer">
              {timeLeft}s
            </Badge>
          )}
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground">{topicTitle}</p>
        <h1 className="text-2xl font-semibold">{chapterTitle}</h1>
      </div>

      <div className="flex items-center gap-3">
        <Progress value={progress} className="flex-1 h-2" />
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          {currentIndex + 1} / {exercises.length}
        </span>
      </div>

      {currentIndex === 0 && !isSubmitted && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              <span className="font-medium">Beispiel:</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>{renderSentenceWithBlank(exampleExercise.sentence, exampleExercise.blankPosition, exampleAnswer)}</p>
            <p className="text-sm text-muted-foreground">{exampleExplanation}</p>
          </CardContent>
        </Card>
      )}

      <Card data-testid="card-exercise">
        <CardContent className="p-6 space-y-6">
          <div className="text-center py-4">
            {renderSentenceWithBlank(
              currentExercise.sentence, 
              currentExercise.blankPosition, 
              isSubmitted ? userAnswer : undefined,
              isSubmitted
            )}
          </div>

          {isSubmitted && (
            <div className={`p-4 rounded-lg ${isCorrect ? "bg-[hsl(var(--success)/0.1)]" : "bg-destructive/10"}`} data-testid="div-feedback">
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <Check className="w-5 h-5 text-[hsl(var(--success))]" />
                    <span className="font-medium text-[hsl(var(--success))]">Richtig! Super gemacht!</span>
                  </>
                ) : (
                  <>
                    <X className="w-5 h-5 text-destructive" />
                    <span className="font-medium text-destructive">Nicht ganz richtig</span>
                  </>
                )}
              </div>
              {!isCorrect && (
                <p className="text-sm">
                  Richtige Antworten: <strong>{getAllCorrectAnswers(currentExercise)}</strong>
                </p>
              )}
              {currentExercise.hint && (
                <p className="text-sm text-muted-foreground mt-2">{currentExercise.hint}</p>
              )}
            </div>
          )}

          {!isSubmitted ? (
            <Button 
              onClick={handleSubmit} 
              className="w-full" 
              disabled={!userAnswer.trim()}
              data-testid="button-check"
            >
              Prüfen
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handlePrevious} 
                disabled={currentIndex === 0}
                className="flex-1"
                data-testid="button-previous"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Vorherige
              </Button>
              <Button 
                onClick={handleNext} 
                className="flex-1"
                data-testid="button-next"
              >
                {currentIndex < exercises.length - 1 ? (
                  <>
                    Nächste
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  "Kapitel beenden"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
