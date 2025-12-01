import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Download, Home, RotateCcw, Trophy, Star } from "lucide-react";

interface ExerciseResult {
  exerciseId: number;
  userAnswer: string;
  isCorrect: boolean;
}

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapterTitle: string;
  results: ExerciseResult[];
  onDownloadPdf: () => void;
  onRetry: () => void;
  onHome: () => void;
  isGeneratingPdf?: boolean;
}

export default function CompletionModal({
  isOpen,
  onClose,
  chapterTitle,
  results,
  onDownloadPdf,
  onRetry,
  onHome,
  isGeneratingPdf = false,
}: CompletionModalProps) {
  const correctCount = results.filter(r => r.isCorrect).length;
  const totalCount = results.length;
  const percentage = Math.round((correctCount / totalCount) * 100);

  const getMessage = () => {
    if (percentage >= 90) return { text: "Ausgezeichnet!", icon: Trophy };
    if (percentage >= 70) return { text: "Sehr gut!", icon: Star };
    if (percentage >= 50) return { text: "Gut gemacht!", icon: Star };
    return { text: "Weiter üben!", icon: RotateCcw };
  };

  const { text: messageText, icon: MessageIcon } = getMessage();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-completion">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">{messageText}</DialogTitle>
          <DialogDescription className="text-center">
            {chapterTitle} abgeschlossen
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex justify-center">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
              percentage >= 70 
                ? "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))]" 
                : percentage >= 50 
                  ? "bg-accent/20 text-accent-foreground"
                  : "bg-muted text-muted-foreground"
            }`}>
              <MessageIcon className="w-12 h-12" />
            </div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-4xl font-bold">{percentage}%</p>
            <p className="text-muted-foreground">
              {correctCount} von {totalCount} richtig
            </p>
          </div>

          <Progress value={percentage} className="h-3" />

          <div className="grid gap-3">
            <Button onClick={onDownloadPdf} disabled={isGeneratingPdf} data-testid="button-download-pdf">
              <Download className="w-4 h-4 mr-2" />
              {isGeneratingPdf ? "PDF wird erstellt..." : "Übungen als PDF speichern"}
            </Button>
            
            {percentage < 70 && (
              <Button variant="outline" onClick={onRetry} data-testid="button-retry">
                <RotateCcw className="w-4 h-4 mr-2" />
                Kapitel wiederholen
              </Button>
            )}
            
            <Button variant="ghost" onClick={onHome} data-testid="button-home">
              <Home className="w-4 h-4 mr-2" />
              Zur Übersicht
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
