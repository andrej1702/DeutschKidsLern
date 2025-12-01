import { useLocation, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChapterCard from "@/components/ChapterCard";
import Breadcrumb from "@/components/Breadcrumb";
import TranslationWidget from "@/components/TranslationWidget";

const topicData: Record<string, { title: string; description: string; chapters: { id: number; title: string; isCompleted: boolean; completionPercent: number; exerciseCount: number }[] }> = {
  articles: {
    title: "Artikel lernen",
    description: "Lerne der, die, das für die wichtigsten 500 Wörter",
    chapters: [
      { id: 1, title: "Tiere - der, die, das", isCompleted: true, completionPercent: 100, exerciseCount: 15 },
      { id: 2, title: "Essen und Trinken", isCompleted: true, completionPercent: 80, exerciseCount: 20 },
      { id: 3, title: "Kleidung", isCompleted: true, completionPercent: 100, exerciseCount: 18 },
      { id: 4, title: "Schulsachen", isCompleted: false, completionPercent: 0, exerciseCount: 12 },
      { id: 5, title: "Familie", isCompleted: false, completionPercent: 0, exerciseCount: 10 },
      { id: 6, title: "Möbel und Haus", isCompleted: false, completionPercent: 0, exerciseCount: 22 },
      { id: 7, title: "Körperteile", isCompleted: false, completionPercent: 0, exerciseCount: 16 },
      { id: 8, title: "Natur", isCompleted: false, completionPercent: 0, exerciseCount: 18 },
      { id: 9, title: "Berufe", isCompleted: false, completionPercent: 0, exerciseCount: 14 },
      { id: 10, title: "Verkehrsmittel", isCompleted: false, completionPercent: 0, exerciseCount: 12 },
    ],
  },
  prepositions: {
    title: "Präpositionen",
    description: "Lerne im, auf, in, um und mehr richtig zu benutzen",
    chapters: [
      { id: 1, title: "Wo ist was? (auf, unter, neben)", isCompleted: false, completionPercent: 0, exerciseCount: 15 },
      { id: 2, title: "Im Haus (in, an, auf)", isCompleted: false, completionPercent: 0, exerciseCount: 18 },
      { id: 3, title: "In der Stadt (durch, um, entlang)", isCompleted: false, completionPercent: 0, exerciseCount: 16 },
      { id: 4, title: "Zeit (vor, nach, während)", isCompleted: false, completionPercent: 0, exerciseCount: 14 },
      { id: 5, title: "Bewegung (zu, von, nach)", isCompleted: false, completionPercent: 0, exerciseCount: 20 },
      { id: 6, title: "Mit wem? (mit, ohne, für)", isCompleted: false, completionPercent: 0, exerciseCount: 12 },
      { id: 7, title: "Wechselpräpositionen", isCompleted: false, completionPercent: 0, exerciseCount: 22 },
      { id: 8, title: "Gemischte Übungen", isCompleted: false, completionPercent: 0, exerciseCount: 25 },
    ],
  },
  verbs: {
    title: "Verben konjugieren",
    description: "Konjugiere Verben in allen wichtigen Zeitformen",
    chapters: [
      { id: 1, title: "Präsens - sein und haben", isCompleted: true, completionPercent: 100, exerciseCount: 12 },
      { id: 2, title: "Präsens - regelmäßige Verben", isCompleted: true, completionPercent: 60, exerciseCount: 20 },
      { id: 3, title: "Präsens - unregelmäßige Verben", isCompleted: true, completionPercent: 100, exerciseCount: 18 },
      { id: 4, title: "Präsens - Modalverben", isCompleted: true, completionPercent: 75, exerciseCount: 15 },
      { id: 5, title: "Perfekt - haben", isCompleted: true, completionPercent: 100, exerciseCount: 16 },
      { id: 6, title: "Perfekt - sein", isCompleted: true, completionPercent: 100, exerciseCount: 14 },
      { id: 7, title: "Perfekt - gemischt", isCompleted: true, completionPercent: 90, exerciseCount: 20 },
      { id: 8, title: "Präteritum - sein und haben", isCompleted: false, completionPercent: 0, exerciseCount: 12 },
      { id: 9, title: "Präteritum - regelmäßig", isCompleted: false, completionPercent: 0, exerciseCount: 18 },
      { id: 10, title: "Präteritum - unregelmäßig", isCompleted: false, completionPercent: 0, exerciseCount: 20 },
      { id: 11, title: "Futur I", isCompleted: false, completionPercent: 0, exerciseCount: 15 },
      { id: 12, title: "Alle Zeiten gemischt", isCompleted: false, completionPercent: 0, exerciseCount: 25 },
    ],
  },
};

export default function Topic() {
  const { topicId } = useParams<{ topicId: string }>();
  const [, setLocation] = useLocation();
  
  const topic = topicData[topicId || ""] || topicData.articles;

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6">
          <Breadcrumb items={[{ label: topic.title }]} />
        </div>

        <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
          <div>
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")} 
              className="mb-2 -ml-2"
              data-testid="button-back-home"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Zurück
            </Button>
            <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-topic-title">{topic.title}</h1>
            <p className="text-muted-foreground mt-1">{topic.description}</p>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Wähle ein Kapitel - du kannst sie in beliebiger Reihenfolge bearbeiten.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {topic.chapters.map((chapter) => (
            <ChapterCard
              key={chapter.id}
              chapterNumber={chapter.id}
              title={chapter.title}
              isCompleted={chapter.isCompleted}
              completionPercent={chapter.completionPercent}
              exerciseCount={chapter.exerciseCount}
              onClick={() => setLocation(`/topic/${topicId}/chapter/${chapter.id}`)}
            />
          ))}
        </div>

        <div className="mt-8 max-w-2xl mx-auto">
          <TranslationWidget variant="inline" />
        </div>
      </div>
    </div>
  );
}
