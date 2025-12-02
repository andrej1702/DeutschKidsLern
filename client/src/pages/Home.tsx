import { useLocation } from "wouter";
import TopicCard from "@/components/TopicCard";
import TranslationWidget from "@/components/TranslationWidget";

const mockTopics = [
  {
    id: "articles",
    title: "Artikel lernen",
    description: "Lerne der, die, das und ein, eine - bestimmte und unbestimmte Artikel für 555 Wörter",
    icon: "articles" as const,
    progress: 35,
    totalChapters: 15,
    completedChapters: 3,
  },
  {
    id: "prepositions",
    title: "Präpositionen",
    description: "Im, auf, unter, über, neben, in, um - lerne die richtigen Präpositionen",
    icon: "prepositions" as const,
    progress: 0,
    totalChapters: 8,
    completedChapters: 0,
  },
  {
    id: "verbs",
    title: "Verben konjugieren",
    description: "Konjugiere Verben in Präsens, Präteritum, Perfekt und Zukunft",
    icon: "verbs" as const,
    progress: 60,
    totalChapters: 12,
    completedChapters: 7,
  },
];

const lightColors = [
  "text-red-400", "text-orange-400", "text-amber-400", "text-yellow-400",
  "text-lime-400", "text-green-400", "text-emerald-400", "text-teal-400",
  "text-cyan-400", "text-sky-400", "text-blue-400", "text-indigo-400",
  "text-violet-400", "text-purple-400", "text-fuchsia-400", "text-pink-400",
  "text-rose-400",
];

function ColorfulText({ text }: { text: string }) {
  let colorIndex = 0;
  return (
    <>
      {text.split("").map((char, i) => {
        if (char === " " || char === "." || char === "!" || char === ",") {
          return <span key={i}>{char}</span>;
        }
        const color = lightColors[colorIndex % lightColors.length];
        colorIndex++;
        return (
          <span key={i} className={color}>
            {char}
          </span>
        );
      })}
    </>
  );
}

export default function Home() {
  const [, setLocation] = useLocation();

  const subtitleLine1 = "Lerne Deutsch spielend! Wähle ein Thema und starte mit den Übungen.";
  const subtitleLine2 = "Du kannst die Kapitel in beliebiger Reihenfolge bearbeiten.";

  return (
    <div className="min-h-screen">
      <section className="py-12 px-4 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-hero-title">
            Willkommen bei{" "}
            <span className="text-red-500">K</span>
            <span className="text-orange-500">i</span>
            <span className="text-yellow-500">d</span>
            <span className="text-yellow-300">s</span>
            <span className="text-blue-500">G</span>
            <span className="text-indigo-500">o</span>
            <span>German</span>!
          </h1>
          <p className="text-lg max-w-2xl mx-auto font-medium" data-testid="text-hero-description">
            <ColorfulText text={subtitleLine1} />
            <br />
            <ColorfulText text={subtitleLine2} />
          </p>
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative inline-flex w-full justify-center mb-8">
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="w-80 h-16 bg-gray-300/40 dark:bg-gray-600/30 rounded-full blur-xl"></div>
            </div>
            <h2 className="text-2xl font-semibold text-center relative z-10">Wähle dein Thema</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                icon={topic.icon}
                progress={topic.progress}
                totalChapters={topic.totalChapters}
                completedChapters={topic.completedChapters}
                onClick={() => setLocation(`/topic/${topic.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <TranslationWidget variant="inline" />
        </div>
      </section>
    </div>
  );
}
