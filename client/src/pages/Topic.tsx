import { useLocation, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChapterCard from "@/components/ChapterCard";
import Breadcrumb from "@/components/Breadcrumb";
import TranslationWidget from "@/components/TranslationWidget";
import { useChapterProgress } from "@/hooks/useChapterProgress";

const topicData: Record<string, { title: string; description: string; chapters: { id: number; title: string; exerciseCount: number }[] }> = {
  articles: {
    title: "Artikel lernen",
    description: "Lerne der, die, das und ein, eine - bestimmte und unbestimmte Artikel für 555 Wörter",
    chapters: [
      { id: 1, title: "Tiere - der, die, das", exerciseCount: 12 },
      { id: 2, title: "Essen und Trinken", exerciseCount: 12 },
      { id: 3, title: "Kleidung", exerciseCount: 12 },
      { id: 4, title: "Schulsachen", exerciseCount: 12 },
      { id: 5, title: "Familie", exerciseCount: 12 },
      { id: 6, title: "Möbel und Haus", exerciseCount: 12 },
      { id: 7, title: "Körperteile", exerciseCount: 12 },
      { id: 8, title: "Natur", exerciseCount: 12 },
      { id: 9, title: "Berufe", exerciseCount: 12 },
      { id: 10, title: "Verkehrsmittel", exerciseCount: 12 },
      { id: 11, title: "Tiere - ein, eine", exerciseCount: 12 },
      { id: 12, title: "Essen - ein, eine", exerciseCount: 12 },
      { id: 13, title: "Im Alltag - ein, eine", exerciseCount: 12 },
      { id: 14, title: "Gemischt - der/die/das oder ein/eine", exerciseCount: 12 },
      { id: 15, title: "Spielzeug und Hobbys", exerciseCount: 12 },
      { id: 16, title: "Wetter und Jahreszeiten", exerciseCount: 12 },
      { id: 17, title: "Gebäude und Orte", exerciseCount: 12 },
      { id: 18, title: "Sport und Freizeit", exerciseCount: 12 },
      { id: 19, title: "Alle Artikel - Abschlusstest", exerciseCount: 12 },
    ],
  },
  prepositions: {
    title: "Präpositionen",
    description: "Lerne im, auf, unter, über, neben und mehr richtig zu benutzen",
    chapters: [
      { id: 1, title: "Wo ist was? (in, an, auf, unter, über, neben, vor, hinter, zwischen)", exerciseCount: 12 },
      { id: 2, title: "Im Haus (in, an, auf, zum, zur, neben, über, unter, aus, nach)", exerciseCount: 12 },
      { id: 3, title: "In der Stadt (durch, um, entlang, an, bei, gegenüber, bis)", exerciseCount: 12 },
      { id: 4, title: "Zeit (vor, nach, während, seit, bis, um, ab, gegen)", exerciseCount: 12 },
      { id: 5, title: "Bewegung (zu, von, nach, aus, in, durch, über, um)", exerciseCount: 12 },
      { id: 6, title: "Mit wem? (mit, ohne, für, gegen, bei, außer, statt)", exerciseCount: 12 },
      { id: 7, title: "Wechselpräpositionen (in, an, auf, unter, über, vor, hinter, neben, zwischen)", exerciseCount: 12 },
      { id: 8, title: "Gemischte Übungen (alle Präpositionen)", exerciseCount: 12 },
    ],
  },
  verbs: {
    title: "Verben konjugieren",
    description: "Konjugiere Verben in allen wichtigen Zeitformen",
    chapters: [
      { id: 1, title: "Präsens - sein und haben", exerciseCount: 12 },
      { id: 2, title: "Präsens - regelmäßige Verben", exerciseCount: 12 },
      { id: 3, title: "Präsens - unregelmäßige Verben", exerciseCount: 12 },
      { id: 4, title: "Präsens - Modalverben", exerciseCount: 12 },
      { id: 5, title: "Perfekt - haben", exerciseCount: 12 },
      { id: 6, title: "Perfekt - sein", exerciseCount: 12 },
      { id: 7, title: "Perfekt - gemischt", exerciseCount: 12 },
      { id: 8, title: "Präteritum - sein und haben", exerciseCount: 12 },
      { id: 9, title: "Präteritum - regelmäßig", exerciseCount: 12 },
      { id: 10, title: "Präteritum - unregelmäßig", exerciseCount: 12 },
      { id: 11, title: "Futur I", exerciseCount: 12 },
      { id: 12, title: "Alle Zeiten gemischt", exerciseCount: 12 },
    ],
  },
};

export default function Topic() {
  const { topicId } = useParams<{ topicId: string }>();
  const [, setLocation] = useLocation();
  const { getTopicProgress } = useChapterProgress();
  
  const topic = topicData[topicId || ""] || topicData.articles;
  const topicProgress = getTopicProgress(topicId || "articles");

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
          {topic.chapters.map((chapter) => {
            const progress = topicProgress[chapter.id];
            return (
              <ChapterCard
                key={chapter.id}
                chapterNumber={chapter.id}
                title={chapter.title}
                isCompleted={progress?.isCompleted || false}
                completionPercent={progress?.completionPercent || 0}
                exerciseCount={chapter.exerciseCount}
                onClick={() => setLocation(`/topic/${topicId}/chapter/${chapter.id}`)}
              />
            );
          })}
        </div>

        <div className="mt-8 max-w-2xl mx-auto">
          <TranslationWidget variant="inline" />
        </div>
      </div>
    </div>
  );
}
