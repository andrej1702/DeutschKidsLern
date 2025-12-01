import { useState } from "react";
import { useLocation, useParams } from "wouter";
import ExerciseContainer from "@/components/ExerciseContainer";
import CompletionModal from "@/components/CompletionModal";
import TranslationWidget from "@/components/TranslationWidget";
import Breadcrumb from "@/components/Breadcrumb";

const exerciseData: Record<string, Record<number, {
  chapterTitle: string;
  exercises: { id: number; sentence: string; blankPosition: number; correctAnswer: string; alternatives?: string[]; hint?: string }[];
  exampleExercise: { id: number; sentence: string; blankPosition: number; correctAnswer: string };
  exampleAnswer: string;
  exampleExplanation: string;
}>> = {
  articles: {
    1: {
      chapterTitle: "Tiere - der, die, das",
      exercises: [
        { id: 1, sentence: "_____ Hund bellt laut.", blankPosition: 0, correctAnswer: "Der", hint: "Hund ist maskulin." },
        { id: 2, sentence: "_____ Katze schläft auf dem Sofa.", blankPosition: 0, correctAnswer: "Die", hint: "Katze ist feminin." },
        { id: 3, sentence: "_____ Pferd galoppiert über die Wiese.", blankPosition: 0, correctAnswer: "Das", hint: "Pferd ist neutral." },
        { id: 4, sentence: "Ich sehe _____ Vogel im Baum.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 5, sentence: "_____ Maus ist sehr klein.", blankPosition: 0, correctAnswer: "Die", hint: "Maus ist feminin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Elefant ist groß.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "'Der' ist der bestimmte Artikel für maskuline Wörter. Elefant ist maskulin.",
    },
    4: {
      chapterTitle: "Schulsachen",
      exercises: [
        { id: 1, sentence: "_____ Bleistift liegt auf dem Tisch.", blankPosition: 0, correctAnswer: "Der", hint: "Bleistift ist maskulin." },
        { id: 2, sentence: "Wo ist _____ Radiergummi?", blankPosition: 2, correctAnswer: "der", hint: "Radiergummi ist maskulin." },
        { id: 3, sentence: "_____ Heft ist blau.", blankPosition: 0, correctAnswer: "Das", hint: "Heft ist neutral." },
        { id: 4, sentence: "Ich brauche _____ Schere.", blankPosition: 2, correctAnswer: "die", hint: "Schere ist feminin." },
        { id: 5, sentence: "_____ Tasche ist schwer.", blankPosition: 0, correctAnswer: "Die", hint: "Tasche ist feminin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Buch ist interessant.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Buch ist neutral.",
    },
  },
  prepositions: {
    1: {
      chapterTitle: "Wo ist was? (auf, unter, neben)",
      exercises: [
        { id: 1, sentence: "Die Katze sitzt _____ dem Stuhl.", blankPosition: 3, correctAnswer: "auf", alternatives: ["unter", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 2, sentence: "Der Ball liegt _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", alternatives: ["unter", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 3, sentence: "Das Buch steht _____ der Lampe.", blankPosition: 3, correctAnswer: "neben", alternatives: ["auf", "unter"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 4, sentence: "Das Bild hängt _____ dem Sofa.", blankPosition: 3, correctAnswer: "über", alternatives: ["neben"], hint: "'Über' oder 'neben' sind möglich" },
        { id: 5, sentence: "Die Schuhe stehen _____ dem Bett.", blankPosition: 3, correctAnswer: "unter", alternatives: ["neben"], hint: "'Unter' oder 'neben' sind möglich" },
      ],
      exampleExercise: { id: 0, sentence: "Die Tasse steht _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf" },
      exampleAnswer: "auf",
      exampleExplanation: "'Auf', 'unter' oder 'neben' - je nachdem wo die Tasse ist. Hier: auf dem Tisch.",
    },
  },
  verbs: {
    1: {
      chapterTitle: "Präsens - sein und haben",
      exercises: [
        { id: 1, sentence: "Ich _____ müde.", blankPosition: 1, correctAnswer: "bin", hint: "sein: ich bin" },
        { id: 2, sentence: "Du _____ ein Buch.", blankPosition: 1, correctAnswer: "hast", hint: "haben: du hast" },
        { id: 3, sentence: "Er _____ mein Freund.", blankPosition: 1, correctAnswer: "ist", hint: "sein: er/sie/es ist" },
        { id: 4, sentence: "Wir _____ Hunger.", blankPosition: 1, correctAnswer: "haben", hint: "haben: wir haben" },
        { id: 5, sentence: "Sie _____ glücklich.", blankPosition: 1, correctAnswer: "sind", hint: "sein: sie (Plural) sind" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ ein Kind.", blankPosition: 1, correctAnswer: "bin" },
      exampleAnswer: "bin",
      exampleExplanation: "'Sein' wird unregelmäßig konjugiert: ich bin, du bist, er/sie/es ist...",
    },
    8: {
      chapterTitle: "Präteritum - sein und haben",
      exercises: [
        { id: 1, sentence: "Ich _____ gestern krank.", blankPosition: 1, correctAnswer: "war", hint: "sein im Präteritum: ich war" },
        { id: 2, sentence: "Du _____ keine Zeit.", blankPosition: 1, correctAnswer: "hattest", hint: "haben im Präteritum: du hattest" },
        { id: 3, sentence: "Sie _____ in der Schule.", blankPosition: 1, correctAnswer: "war", hint: "sein im Präteritum: er/sie/es war" },
        { id: 4, sentence: "Wir _____ viel Spaß.", blankPosition: 1, correctAnswer: "hatten", hint: "haben im Präteritum: wir hatten" },
        { id: 5, sentence: "Die Kinder _____ müde.", blankPosition: 2, correctAnswer: "waren", hint: "sein im Präteritum: sie waren" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ gestern zu Hause.", blankPosition: 1, correctAnswer: "war" },
      exampleAnswer: "war",
      exampleExplanation: "'Sein' im Präteritum: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie waren.",
    },
  },
};

const topicTitles: Record<string, string> = {
  articles: "Artikel lernen",
  prepositions: "Präpositionen",
  verbs: "Verben konjugieren",
};

export default function Exercise() {
  const { topicId, chapterId } = useParams<{ topicId: string; chapterId: string }>();
  const [, setLocation] = useLocation();
  const [showCompletion, setShowCompletion] = useState(false);
  const [results, setResults] = useState<{ exerciseId: number; userAnswer: string; isCorrect: boolean }[]>([]);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const topic = topicId || "articles";
  const chapter = parseInt(chapterId || "1");
  
  const defaultExercises = exerciseData.articles[1];
  const chapterData = exerciseData[topic]?.[chapter] || defaultExercises;
  const topicTitle = topicTitles[topic] || "Artikel lernen";

  const handleComplete = (exerciseResults: { exerciseId: number; userAnswer: string; isCorrect: boolean }[]) => {
    setResults(exerciseResults);
    setShowCompletion(true);
  };

  const fillSentenceWithAnswer = (sentence: string, answer: string): string => {
    return sentence.replace("_____", answer);
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const exerciseResults = results.map((r, i) => {
      const exercise = chapterData.exercises.find(ex => ex.id === r.exerciseId);
      if (!exercise) return `${i + 1}. Nicht gefunden`;
      
      const filledSentence = fillSentenceWithAnswer(exercise.sentence, r.userAnswer);
      const correctSentence = fillSentenceWithAnswer(exercise.sentence, exercise.correctAnswer);
      const status = r.isCorrect ? "✓ Richtig" : "✗ Falsch";
      
      if (r.isCorrect) {
        return `${i + 1}. ${filledSentence}\n   ${status}`;
      } else {
        return `${i + 1}. ${filledSentence}\n   ${status} - Richtig wäre: ${correctSentence}`;
      }
    }).join("\n\n");
    
    const pdfContent = `
KidsGoGerman - Übungsergebnisse
================================

Thema: ${topicTitle}
Kapitel: ${chapterData.chapterTitle}
Datum: ${new Date().toLocaleDateString("de-DE")}

════════════════════════════════
DEINE ÜBUNGEN
════════════════════════════════

${exerciseResults}

════════════════════════════════
ZUSAMMENFASSUNG
════════════════════════════════

Richtig: ${results.filter(r => r.isCorrect).length} von ${results.length} Aufgaben
Prozent: ${Math.round((results.filter(r => r.isCorrect).length / results.length) * 100)}%

${results.filter(r => r.isCorrect).length === results.length ? "🎉 Super! Alles richtig!" : "Weiter üben - du schaffst das!"}
    `.trim();
    
    const blob = new Blob([pdfContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `KidsGoGerman_${topic}_Kapitel${chapter}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    setIsGeneratingPdf(false);
  };

  const handleRetry = () => {
    setShowCompletion(false);
    setResults([]);
  };

  return (
    <div className="min-h-screen pb-8">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <Breadcrumb items={[
          { label: topicTitle, href: `/topic/${topic}` },
          { label: chapterData.chapterTitle },
        ]} />
      </div>

      <ExerciseContainer
        topicTitle={topicTitle}
        chapterTitle={chapterData.chapterTitle}
        exercises={chapterData.exercises}
        exampleExercise={chapterData.exampleExercise}
        exampleAnswer={chapterData.exampleAnswer}
        exampleExplanation={chapterData.exampleExplanation}
        onComplete={handleComplete}
        onBack={() => setLocation(`/topic/${topic}`)}
        timerEnabled={false}
        timerSeconds={30}
      />

      <div className="max-w-2xl mx-auto px-4 mt-8">
        <TranslationWidget variant="inline" />
      </div>

      <CompletionModal
        isOpen={showCompletion}
        onClose={() => setShowCompletion(false)}
        chapterTitle={chapterData.chapterTitle}
        results={results}
        onDownloadPdf={handleDownloadPdf}
        onRetry={handleRetry}
        onHome={() => setLocation("/")}
        isGeneratingPdf={isGeneratingPdf}
      />
    </div>
  );
}
