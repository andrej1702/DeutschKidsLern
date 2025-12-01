import { useState } from "react";
import CompletionModal from "../CompletionModal";
import { Button } from "@/components/ui/button";

export default function CompletionModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  // todo: remove mock functionality
  const mockResults = [
    { exerciseId: 1, userAnswer: "auf", isCorrect: true },
    { exerciseId: 2, userAnswer: "in", isCorrect: false },
    { exerciseId: 3, userAnswer: "auf", isCorrect: true },
    { exerciseId: 4, userAnswer: "im", isCorrect: true },
    { exerciseId: 5, userAnswer: "auf", isCorrect: true },
  ];

  return (
    <div className="p-6">
      <Button onClick={() => setIsOpen(true)}>Modal öffnen</Button>
      <CompletionModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        chapterTitle="Kapitel 1: Wo ist was?"
        results={mockResults}
        onDownloadPdf={() => console.log("Download PDF")}
        onRetry={() => console.log("Retry")}
        onHome={() => console.log("Go home")}
      />
    </div>
  );
}
