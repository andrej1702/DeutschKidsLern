import ExerciseContainer from "../ExerciseContainer";

export default function ExerciseContainerExample() {
  // todo: remove mock functionality
  const mockExercises = [
    { id: 1, sentence: "Ich sitze _____ einem Pferd.", blankPosition: 2, correctAnswer: "auf", hint: "'Auf' benutzen wir bei einer Position oberhalb von etwas." },
    { id: 2, sentence: "Das Buch liegt _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' bedeutet: oben auf einer Fläche." },
    { id: 3, sentence: "Ich gehe _____ die Schule.", blankPosition: 2, correctAnswer: "in", hint: "'In' benutzen wir, wenn wir hineingehen." },
  ];

  const exampleExercise = {
    id: 0,
    sentence: "Die Katze sitzt _____ dem Sofa.",
    blankPosition: 3,
    correctAnswer: "auf",
  };

  return (
    <div className="bg-background min-h-screen py-6">
      <ExerciseContainer
        topicTitle="Präpositionen"
        chapterTitle="Kapitel 1: Wo ist was?"
        exercises={mockExercises}
        exampleExercise={exampleExercise}
        exampleAnswer="auf"
        exampleExplanation="'Auf' benutzen wir, wenn etwas oben auf einer Oberfläche ist."
        onComplete={(results) => console.log("Completed:", results)}
        onBack={() => console.log("Back clicked")}
        timerEnabled={false}
        timerSeconds={30}
      />
    </div>
  );
}
