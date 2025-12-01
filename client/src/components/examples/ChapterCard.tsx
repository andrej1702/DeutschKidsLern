import ChapterCard from "../ChapterCard";

export default function ChapterCardExample() {
  // todo: remove mock functionality
  const chapters = [
    { id: 1, title: "Tiere - der, die, das", isCompleted: true, exerciseCount: 15 },
    { id: 2, title: "Essen und Trinken", isCompleted: true, exerciseCount: 20 },
    { id: 3, title: "Kleidung", isCompleted: false, exerciseCount: 18 },
    { id: 4, title: "Schulsachen", isCompleted: false, exerciseCount: 12 },
    { id: 5, title: "Familie", isCompleted: false, exerciseCount: 10 },
    { id: 6, title: "Möbel und Haus", isCompleted: false, exerciseCount: 22 },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6 max-w-4xl">
      {chapters.map((chapter) => (
        <ChapterCard
          key={chapter.id}
          chapterNumber={chapter.id}
          title={chapter.title}
          isCompleted={chapter.isCompleted}
          exerciseCount={chapter.exerciseCount}
          onClick={() => console.log(`Chapter ${chapter.id} clicked`)}
        />
      ))}
    </div>
  );
}
