import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Play, RotateCcw } from "lucide-react";

interface ChapterCardProps {
  chapterNumber: number;
  title: string;
  isCompleted: boolean;
  exerciseCount: number;
  onClick: () => void;
}

export default function ChapterCard({
  chapterNumber,
  title,
  isCompleted,
  exerciseCount,
  onClick,
}: ChapterCardProps) {
  return (
    <Card 
      className="hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
      onClick={onClick}
      data-testid={`card-chapter-${chapterNumber}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
            isCompleted 
              ? "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]" 
              : "bg-muted text-muted-foreground"
          }`}>
            {isCompleted ? <Check className="w-5 h-5" /> : chapterNumber}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm leading-tight mb-1 truncate">{title}</h3>
            <p className="text-xs text-muted-foreground">{exerciseCount} Übungen</p>
          </div>
        </div>
        <Button 
          variant={isCompleted ? "outline" : "default"} 
          size="sm" 
          className="w-full"
          data-testid={`button-chapter-${chapterNumber}-action`}
        >
          {isCompleted ? (
            <>
              <RotateCcw className="w-3 h-3 mr-1" />
              Wiederholen
            </>
          ) : (
            <>
              <Play className="w-3 h-3 mr-1" />
              Starten
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
