import TopicCard from "../TopicCard";

export default function TopicCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 max-w-5xl">
      <TopicCard
        title="Artikel lernen"
        description="Lerne der, die, das - bestimmte und unbestimmte Artikel für 500 wichtige Wörter"
        icon="articles"
        progress={35}
        totalChapters={10}
        completedChapters={3}
        onClick={() => console.log("Artikel clicked")}
      />
      <TopicCard
        title="Präpositionen"
        description="Im, auf, in, um - lerne die richtigen Präpositionen im Kontext zu benutzen"
        icon="prepositions"
        progress={0}
        totalChapters={8}
        completedChapters={0}
        onClick={() => console.log("Präpositionen clicked")}
      />
      <TopicCard
        title="Verben konjugieren"
        description="Konjugiere Verben in Präsens, Präteritum, Perfekt und Zukunft"
        icon="verbs"
        progress={60}
        totalChapters={12}
        completedChapters={7}
        onClick={() => console.log("Verben clicked")}
      />
    </div>
  );
}
