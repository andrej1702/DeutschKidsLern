import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import ExerciseContainer from "@/components/ExerciseContainer";
import CompletionModal from "@/components/CompletionModal";
import TranslationWidget from "@/components/TranslationWidget";
import Breadcrumb from "@/components/Breadcrumb";
import { useChapterProgress } from "@/hooks/useChapterProgress";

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
    2: {
      chapterTitle: "Essen und Trinken",
      exercises: [
        { id: 1, sentence: "_____ Apfel ist rot.", blankPosition: 0, correctAnswer: "Der", hint: "Apfel ist maskulin." },
        { id: 2, sentence: "_____ Milch ist weiß.", blankPosition: 0, correctAnswer: "Die", hint: "Milch ist feminin." },
        { id: 3, sentence: "_____ Brot ist frisch.", blankPosition: 0, correctAnswer: "Das", hint: "Brot ist neutral." },
        { id: 4, sentence: "Ich esse _____ Banane.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ feminin bleibt 'die'." },
        { id: 5, sentence: "_____ Wasser ist kalt.", blankPosition: 0, correctAnswer: "Das", hint: "Wasser ist neutral." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Kuchen schmeckt gut.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "'Der' ist der bestimmte Artikel für maskuline Wörter. Kuchen ist maskulin.",
    },
    3: {
      chapterTitle: "Kleidung",
      exercises: [
        { id: 1, sentence: "_____ Hose ist blau.", blankPosition: 0, correctAnswer: "Die", hint: "Hose ist feminin." },
        { id: 2, sentence: "_____ Hemd ist weiß.", blankPosition: 0, correctAnswer: "Das", hint: "Hemd ist neutral." },
        { id: 3, sentence: "Ich trage _____ Jacke.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ feminin: die → die" },
        { id: 4, sentence: "_____ Schuh passt gut.", blankPosition: 0, correctAnswer: "Der", hint: "Schuh ist maskulin." },
        { id: 5, sentence: "_____ Kleid ist schön.", blankPosition: 0, correctAnswer: "Das", hint: "Kleid ist neutral." },
      ],
      exampleExercise: { id: 0, sentence: "_____ T-Shirt ist neu.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. T-Shirt ist neutral.",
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
    5: {
      chapterTitle: "Familie",
      exercises: [
        { id: 1, sentence: "_____ Mutter kocht das Essen.", blankPosition: 0, correctAnswer: "Die", hint: "Mutter ist feminin." },
        { id: 2, sentence: "_____ Vater arbeitet.", blankPosition: 0, correctAnswer: "Der", hint: "Vater ist maskulin." },
        { id: 3, sentence: "_____ Kind spielt im Garten.", blankPosition: 0, correctAnswer: "Das", hint: "Kind ist neutral." },
        { id: 4, sentence: "Ich liebe _____ Oma.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ feminin: die → die" },
        { id: 5, sentence: "_____ Bruder ist älter als ich.", blankPosition: 0, correctAnswer: "Der", hint: "Bruder ist maskulin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Schwester singt gern.", blankPosition: 0, correctAnswer: "Die" },
      exampleAnswer: "Die",
      exampleExplanation: "'Die' ist der bestimmte Artikel für feminine Wörter. Schwester ist feminin.",
    },
    6: {
      chapterTitle: "Möbel und Haus",
      exercises: [
        { id: 1, sentence: "_____ Tisch steht im Wohnzimmer.", blankPosition: 0, correctAnswer: "Der", hint: "Tisch ist maskulin." },
        { id: 2, sentence: "_____ Sofa ist bequem.", blankPosition: 0, correctAnswer: "Das", hint: "Sofa ist neutral." },
        { id: 3, sentence: "_____ Lampe leuchtet hell.", blankPosition: 0, correctAnswer: "Die", hint: "Lampe ist feminin." },
        { id: 4, sentence: "Ich sitze auf _____ Stuhl.", blankPosition: 3, correctAnswer: "dem", hint: "Dativ maskulin: der → dem" },
        { id: 5, sentence: "_____ Fenster ist offen.", blankPosition: 0, correctAnswer: "Das", hint: "Fenster ist neutral." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Bett ist groß.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Bett ist neutral.",
    },
    7: {
      chapterTitle: "Körperteile",
      exercises: [
        { id: 1, sentence: "_____ Kopf tut mir weh.", blankPosition: 0, correctAnswer: "Der", hint: "Kopf ist maskulin." },
        { id: 2, sentence: "_____ Hand ist kalt.", blankPosition: 0, correctAnswer: "Die", hint: "Hand ist feminin." },
        { id: 3, sentence: "_____ Auge ist blau.", blankPosition: 0, correctAnswer: "Das", hint: "Auge ist neutral." },
        { id: 4, sentence: "Ich wasche mir _____ Hände.", blankPosition: 3, correctAnswer: "die", hint: "Plural: die Hände" },
        { id: 5, sentence: "_____ Fuß ist groß.", blankPosition: 0, correctAnswer: "Der", hint: "Fuß ist maskulin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Nase ist in der Mitte vom Gesicht.", blankPosition: 0, correctAnswer: "Die" },
      exampleAnswer: "Die",
      exampleExplanation: "'Die' ist der bestimmte Artikel für feminine Wörter. Nase ist feminin.",
    },
    8: {
      chapterTitle: "Natur",
      exercises: [
        { id: 1, sentence: "_____ Baum ist hoch.", blankPosition: 0, correctAnswer: "Der", hint: "Baum ist maskulin." },
        { id: 2, sentence: "_____ Blume blüht.", blankPosition: 0, correctAnswer: "Die", hint: "Blume ist feminin." },
        { id: 3, sentence: "_____ Gras ist grün.", blankPosition: 0, correctAnswer: "Das", hint: "Gras ist neutral." },
        { id: 4, sentence: "Ich sehe _____ Berg.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 5, sentence: "_____ Sonne scheint.", blankPosition: 0, correctAnswer: "Die", hint: "Sonne ist feminin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Wald ist dunkel.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "'Der' ist der bestimmte Artikel für maskuline Wörter. Wald ist maskulin.",
    },
    9: {
      chapterTitle: "Berufe",
      exercises: [
        { id: 1, sentence: "_____ Lehrer erklärt die Aufgabe.", blankPosition: 0, correctAnswer: "Der", hint: "Lehrer ist maskulin." },
        { id: 2, sentence: "_____ Ärztin hilft den Patienten.", blankPosition: 0, correctAnswer: "Die", hint: "Ärztin ist feminin." },
        { id: 3, sentence: "_____ Kind will Pilot werden.", blankPosition: 0, correctAnswer: "Das", hint: "Kind ist neutral." },
        { id: 4, sentence: "Ich frage _____ Polizisten.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 5, sentence: "_____ Köchin backt einen Kuchen.", blankPosition: 0, correctAnswer: "Die", hint: "Köchin ist feminin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Feuerwehrmann löscht das Feuer.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "'Der' ist der bestimmte Artikel für maskuline Wörter. Feuerwehrmann ist maskulin.",
    },
    10: {
      chapterTitle: "Verkehrsmittel",
      exercises: [
        { id: 1, sentence: "_____ Auto fährt schnell.", blankPosition: 0, correctAnswer: "Das", hint: "Auto ist neutral." },
        { id: 2, sentence: "_____ Bus kommt um 8 Uhr.", blankPosition: 0, correctAnswer: "Der", hint: "Bus ist maskulin." },
        { id: 3, sentence: "_____ Straßenbahn ist voll.", blankPosition: 0, correctAnswer: "Die", hint: "Straßenbahn ist feminin." },
        { id: 4, sentence: "Ich fahre mit _____ Fahrrad.", blankPosition: 3, correctAnswer: "dem", hint: "Dativ neutral: das → dem" },
        { id: 5, sentence: "_____ Zug hat Verspätung.", blankPosition: 0, correctAnswer: "Der", hint: "Zug ist maskulin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Flugzeug fliegt hoch.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Flugzeug ist neutral.",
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
    2: {
      chapterTitle: "Im Haus (in, an, auf)",
      exercises: [
        { id: 1, sentence: "Das Bild hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Dinge, die an einer senkrechten Fläche befestigt sind." },
        { id: 2, sentence: "Die Bücher stehen _____ dem Regal.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Dinge, die sich innerhalb eines Möbelstücks befinden." },
        { id: 3, sentence: "Die Lampe steht _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' für Dinge, die oben drauf liegen." },
        { id: 4, sentence: "Der Teppich liegt _____ dem Boden.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' für Dinge, die auf einer Fläche liegen." },
        { id: 5, sentence: "Die Kinder spielen _____ dem Garten.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Orte, in denen man sich aufhält." },
      ],
      exampleExercise: { id: 0, sentence: "Die Uhr hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an" },
      exampleAnswer: "an",
      exampleExplanation: "'An' benutzt man für Dinge, die an einer Wand oder Oberfläche befestigt sind.",
    },
    3: {
      chapterTitle: "In der Stadt (durch, um, entlang)",
      exercises: [
        { id: 1, sentence: "Wir gehen _____ den Park.", blankPosition: 2, correctAnswer: "durch", hint: "'Durch' bedeutet, dass man einen Ort durchquert." },
        { id: 2, sentence: "Die Kinder laufen _____ das Haus.", blankPosition: 3, correctAnswer: "um", hint: "'Um' bedeutet herum, im Kreis." },
        { id: 3, sentence: "Wir spazieren den Fluss _____.", blankPosition: 4, correctAnswer: "entlang", hint: "'Entlang' bedeutet neben etwas her, parallel." },
        { id: 4, sentence: "Der Bus fährt _____ die Stadt.", blankPosition: 3, correctAnswer: "durch", hint: "'Durch' für Bewegung von einer Seite zur anderen." },
        { id: 5, sentence: "Wir fahren die Straße _____.", blankPosition: 4, correctAnswer: "entlang", hint: "'Entlang' für Bewegung parallel zu etwas." },
      ],
      exampleExercise: { id: 0, sentence: "Das Auto fährt _____ den Tunnel.", blankPosition: 3, correctAnswer: "durch" },
      exampleAnswer: "durch",
      exampleExplanation: "'Durch' benutzt man, wenn man etwas von einer Seite zur anderen durchquert.",
    },
    4: {
      chapterTitle: "Zeit (vor, nach, während)",
      exercises: [
        { id: 1, sentence: "_____ dem Frühstück gehe ich zur Schule.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' bedeutet zeitlich danach." },
        { id: 2, sentence: "_____ dem Unterricht spielen wir Fußball.", blankPosition: 0, correctAnswer: "Nach", alternatives: ["Vor"], hint: "'Nach' oder 'Vor' - beides ist grammatisch richtig." },
        { id: 3, sentence: "_____ des Films esse ich Popcorn.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' bedeutet gleichzeitig." },
        { id: 4, sentence: "_____ dem Essen wasche ich mir die Hände.", blankPosition: 0, correctAnswer: "Vor", hint: "'Vor' bedeutet zeitlich davor." },
        { id: 5, sentence: "_____ der Pause reden wir miteinander.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' für Aktionen, die gleichzeitig passieren." },
      ],
      exampleExercise: { id: 0, sentence: "_____ der Schule mache ich Hausaufgaben.", blankPosition: 0, correctAnswer: "Nach" },
      exampleAnswer: "Nach",
      exampleExplanation: "'Nach' bedeutet, dass etwas zeitlich später passiert.",
    },
    5: {
      chapterTitle: "Bewegung (zu, von, nach)",
      exercises: [
        { id: 1, sentence: "Ich gehe _____ Schule.", blankPosition: 2, correctAnswer: "zur", hint: "'Zur' = zu + der (feminin)" },
        { id: 2, sentence: "Wir fahren _____ Berlin.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Städte und Länder ohne Artikel." },
        { id: 3, sentence: "Er kommt _____ der Arbeit.", blankPosition: 2, correctAnswer: "von", hint: "'Von' für Herkunft/Ausgangspunkt." },
        { id: 4, sentence: "Sie geht _____ Arzt.", blankPosition: 2, correctAnswer: "zum", hint: "'Zum' = zu + dem (maskulin)" },
        { id: 5, sentence: "Wir fliegen _____ Spanien.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Länder ohne Artikel." },
      ],
      exampleExercise: { id: 0, sentence: "Ich fahre _____ Supermarkt.", blankPosition: 2, correctAnswer: "zum" },
      exampleAnswer: "zum",
      exampleExplanation: "'Zum' ist die Kurzform von 'zu dem'. Supermarkt ist maskulin.",
    },
    6: {
      chapterTitle: "Mit wem? (mit, ohne, für)",
      exercises: [
        { id: 1, sentence: "Ich spiele _____ meinem Freund.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' für Begleitung." },
        { id: 2, sentence: "Das Geschenk ist _____ meine Mutter.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ für den Empfänger." },
        { id: 3, sentence: "Er geht _____ seine Schwester zur Party.", blankPosition: 2, correctAnswer: "ohne", alternatives: ["mit"], hint: "'Ohne' oder 'mit' - beides ist grammatisch richtig." },
        { id: 4, sentence: "Wir essen _____ der ganzen Familie.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
        { id: 5, sentence: "_____ dich ist alles langweilig.", blankPosition: 0, correctAnswer: "Ohne", hint: "'Ohne' + Akkusativ für Abwesenheit." },
      ],
      exampleExercise: { id: 0, sentence: "Ich gehe _____ meiner Schwester ins Kino.", blankPosition: 2, correctAnswer: "mit" },
      exampleAnswer: "mit",
      exampleExplanation: "'Mit' benutzt man, um Begleitung auszudrücken. 'Mit' verlangt den Dativ.",
    },
    7: {
      chapterTitle: "Wechselpräpositionen",
      exercises: [
        { id: 1, sentence: "Das Buch liegt auf _____ Tisch. (Dativ)", blankPosition: 3, correctAnswer: "dem", hint: "Dativ maskulin: der → dem (Wo? - Ort)" },
        { id: 2, sentence: "Ich lege das Buch auf _____ Tisch. (Akkusativ)", blankPosition: 4, correctAnswer: "den", hint: "Akkusativ maskulin: der → den (Wohin? - Bewegung)" },
        { id: 3, sentence: "Die Katze springt auf _____ Sofa. (Akkusativ)", blankPosition: 4, correctAnswer: "das", hint: "Akkusativ neutral: das → das (Wohin? - Bewegung)" },
        { id: 4, sentence: "Die Katze schläft auf _____ Sofa. (Dativ)", blankPosition: 4, correctAnswer: "dem", hint: "Dativ neutral: das → dem (Wo? - Ort)" },
        { id: 5, sentence: "Ich hänge das Bild an _____ Wand. (Akkusativ)", blankPosition: 5, correctAnswer: "die", hint: "Akkusativ feminin: die → die (Wohin? - Bewegung)" },
      ],
      exampleExercise: { id: 0, sentence: "Der Hund liegt unter _____ Tisch. (Dativ)", blankPosition: 4, correctAnswer: "dem" },
      exampleAnswer: "dem",
      exampleExplanation: "Bei Wechselpräpositionen: Wo? → Dativ, Wohin? → Akkusativ. Hier: Wo liegt der Hund? → Dativ.",
    },
    8: {
      chapterTitle: "Gemischte Übungen",
      exercises: [
        { id: 1, sentence: "Wir fahren _____ dem Auto zur Schule.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' für Transportmittel." },
        { id: 2, sentence: "Das Geschenk ist _____ dich.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ." },
        { id: 3, sentence: "_____ dem Essen gehen wir spazieren.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' für zeitlich danach." },
        { id: 4, sentence: "Die Kinder laufen _____ den Park.", blankPosition: 3, correctAnswer: "durch", hint: "'Durch' für Durchqueren." },
        { id: 5, sentence: "Das Bild hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Befestigung an senkrechter Fläche." },
      ],
      exampleExercise: { id: 0, sentence: "Ich gehe _____ meiner Freundin ins Kino.", blankPosition: 2, correctAnswer: "mit" },
      exampleAnswer: "mit",
      exampleExplanation: "'Mit' + Dativ drückt Begleitung aus.",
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
    2: {
      chapterTitle: "Präsens - regelmäßige Verben",
      exercises: [
        { id: 1, sentence: "Ich _____ gern Musik.", blankPosition: 1, correctAnswer: "höre", hint: "hören: ich höre" },
        { id: 2, sentence: "Du _____ gut Deutsch.", blankPosition: 1, correctAnswer: "sprichst", hint: "sprechen: du sprichst" },
        { id: 3, sentence: "Er _____ ein Bild.", blankPosition: 1, correctAnswer: "malt", hint: "malen: er/sie/es malt" },
        { id: 4, sentence: "Wir _____ Fußball.", blankPosition: 1, correctAnswer: "spielen", hint: "spielen: wir spielen" },
        { id: 5, sentence: "Sie _____ ihre Hausaufgaben.", blankPosition: 1, correctAnswer: "machen", hint: "machen: sie machen" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ Deutsch.", blankPosition: 1, correctAnswer: "lerne" },
      exampleAnswer: "lerne",
      exampleExplanation: "Regelmäßige Verben: Stamm + Endung. lernen: ich lerne, du lernst, er lernt...",
    },
    3: {
      chapterTitle: "Präsens - unregelmäßige Verben",
      exercises: [
        { id: 1, sentence: "Ich _____ jeden Morgen zur Schule.", blankPosition: 1, correctAnswer: "fahre", hint: "fahren: ich fahre, du fährst" },
        { id: 2, sentence: "Du _____ ein Buch.", blankPosition: 1, correctAnswer: "liest", hint: "lesen: du liest (e→ie)" },
        { id: 3, sentence: "Er _____ schnell.", blankPosition: 1, correctAnswer: "läuft", hint: "laufen: er läuft (au→äu)" },
        { id: 4, sentence: "Sie _____ gern Pizza.", blankPosition: 1, correctAnswer: "isst", hint: "essen: sie isst (e→i)" },
        { id: 5, sentence: "Er _____ gut Gitarre.", blankPosition: 1, correctAnswer: "spielt", hint: "spielen: er spielt" },
      ],
      exampleExercise: { id: 0, sentence: "Er _____ gern.", blankPosition: 1, correctAnswer: "schläft" },
      exampleAnswer: "schläft",
      exampleExplanation: "Unregelmäßige Verben ändern oft den Vokal: schlafen → er schläft (a→ä).",
    },
    4: {
      chapterTitle: "Präsens - Modalverben",
      exercises: [
        { id: 1, sentence: "Ich _____ schwimmen.", blankPosition: 1, correctAnswer: "kann", hint: "können: ich kann" },
        { id: 2, sentence: "Du _____ deine Hausaufgaben machen.", blankPosition: 1, correctAnswer: "musst", hint: "müssen: du musst" },
        { id: 3, sentence: "Er _____ heute nicht kommen.", blankPosition: 1, correctAnswer: "will", hint: "wollen: er will" },
        { id: 4, sentence: "Wir _____ ins Kino gehen.", blankPosition: 1, correctAnswer: "möchten", hint: "möchten: wir möchten" },
        { id: 5, sentence: "_____ ich hier bleiben?", blankPosition: 0, correctAnswer: "Darf", hint: "dürfen: darf ich...?" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ Deutsch lernen.", blankPosition: 1, correctAnswer: "will" },
      exampleAnswer: "will",
      exampleExplanation: "Modalverben: können, müssen, wollen, möchten, dürfen, sollen. Sie stehen vor dem Infinitiv.",
    },
    5: {
      chapterTitle: "Perfekt - haben",
      exercises: [
        { id: 1, sentence: "Ich _____ ein Buch gelesen.", blankPosition: 1, correctAnswer: "habe", hint: "Perfekt mit 'haben': ich habe + Partizip II" },
        { id: 2, sentence: "Du _____ Fußball gespielt.", blankPosition: 1, correctAnswer: "hast", hint: "haben: du hast" },
        { id: 3, sentence: "Er _____ viel gelernt.", blankPosition: 1, correctAnswer: "hat", hint: "haben: er hat" },
        { id: 4, sentence: "Wir _____ Pizza gegessen.", blankPosition: 1, correctAnswer: "haben", hint: "haben: wir haben" },
        { id: 5, sentence: "Sie _____ ihre Freunde besucht.", blankPosition: 1, correctAnswer: "haben", hint: "haben: sie (Plural) haben" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ meine Hausaufgaben gemacht.", blankPosition: 1, correctAnswer: "habe" },
      exampleAnswer: "habe",
      exampleExplanation: "Perfekt = haben/sein + Partizip II. Die meisten Verben bilden Perfekt mit 'haben'.",
    },
    6: {
      chapterTitle: "Perfekt - sein",
      exercises: [
        { id: 1, sentence: "Ich _____ nach Berlin gefahren.", blankPosition: 1, correctAnswer: "bin", hint: "Perfekt mit 'sein': Bewegung von A nach B" },
        { id: 2, sentence: "Du _____ schnell gelaufen.", blankPosition: 1, correctAnswer: "bist", hint: "sein: du bist" },
        { id: 3, sentence: "Er _____ spät aufgewacht.", blankPosition: 1, correctAnswer: "ist", hint: "sein: er ist (Zustandsänderung)" },
        { id: 4, sentence: "Wir _____ zu Hause geblieben.", blankPosition: 1, correctAnswer: "sind", hint: "sein: wir sind (bleiben = Zustand)" },
        { id: 5, sentence: "Sie _____ gestern angekommen.", blankPosition: 1, correctAnswer: "sind", hint: "sein: sie sind (Bewegung)" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ zur Schule gegangen.", blankPosition: 1, correctAnswer: "bin" },
      exampleAnswer: "bin",
      exampleExplanation: "Verben der Bewegung (gehen, fahren, fliegen) und Zustandsänderung bilden Perfekt mit 'sein'.",
    },
    7: {
      chapterTitle: "Perfekt - gemischt",
      exercises: [
        { id: 1, sentence: "Ich _____ gestern Pizza gegessen.", blankPosition: 1, correctAnswer: "habe", hint: "essen → Perfekt mit 'haben'" },
        { id: 2, sentence: "Du _____ nach Hause gelaufen.", blankPosition: 1, correctAnswer: "bist", hint: "laufen → Perfekt mit 'sein' (Bewegung)" },
        { id: 3, sentence: "Er _____ das Buch gelesen.", blankPosition: 1, correctAnswer: "hat", hint: "lesen → Perfekt mit 'haben'" },
        { id: 4, sentence: "Wir _____ nach München geflogen.", blankPosition: 1, correctAnswer: "sind", hint: "fliegen → Perfekt mit 'sein' (Bewegung)" },
        { id: 5, sentence: "Sie _____ lange geschlafen.", blankPosition: 1, correctAnswer: "hat", hint: "schlafen → Perfekt mit 'haben'" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ im Park spazieren gegangen.", blankPosition: 1, correctAnswer: "bin" },
      exampleAnswer: "bin",
      exampleExplanation: "Gehen = Bewegung → Perfekt mit 'sein'. Merke: Bewegung/Zustandsänderung = sein, Rest = haben.",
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
    9: {
      chapterTitle: "Präteritum - regelmäßig",
      exercises: [
        { id: 1, sentence: "Ich _____ gestern Deutsch.", blankPosition: 1, correctAnswer: "lernte", hint: "lernen im Präteritum: ich lernte" },
        { id: 2, sentence: "Du _____ ein Bild.", blankPosition: 1, correctAnswer: "maltest", hint: "malen im Präteritum: du maltest" },
        { id: 3, sentence: "Er _____ Fußball.", blankPosition: 1, correctAnswer: "spielte", hint: "spielen im Präteritum: er spielte" },
        { id: 4, sentence: "Wir _____ lange.", blankPosition: 1, correctAnswer: "warteten", hint: "warten im Präteritum: wir warteten" },
        { id: 5, sentence: "Sie _____ laut.", blankPosition: 1, correctAnswer: "lachten", hint: "lachen im Präteritum: sie lachten" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ viel.", blankPosition: 1, correctAnswer: "arbeitete" },
      exampleAnswer: "arbeitete",
      exampleExplanation: "Regelmäßige Verben im Präteritum: Stamm + te. arbeiten → ich arbeitete, du arbeitetest...",
    },
    10: {
      chapterTitle: "Präteritum - unregelmäßig",
      exercises: [
        { id: 1, sentence: "Ich _____ ein gutes Buch.", blankPosition: 1, correctAnswer: "las", hint: "lesen im Präteritum: ich las" },
        { id: 2, sentence: "Du _____ zur Schule.", blankPosition: 1, correctAnswer: "gingst", hint: "gehen im Präteritum: du gingst" },
        { id: 3, sentence: "Er _____ schnell.", blankPosition: 1, correctAnswer: "fuhr", hint: "fahren im Präteritum: er fuhr" },
        { id: 4, sentence: "Wir _____ viel.", blankPosition: 1, correctAnswer: "aßen", hint: "essen im Präteritum: wir aßen" },
        { id: 5, sentence: "Sie _____ die ganze Nacht.", blankPosition: 1, correctAnswer: "schliefen", hint: "schlafen im Präteritum: sie schliefen" },
      ],
      exampleExercise: { id: 0, sentence: "Er _____ Deutsch.", blankPosition: 1, correctAnswer: "sprach" },
      exampleAnswer: "sprach",
      exampleExplanation: "Unregelmäßige Verben ändern den Stammvokal: sprechen → er sprach, lesen → er las.",
    },
    11: {
      chapterTitle: "Futur I",
      exercises: [
        { id: 1, sentence: "Ich _____ morgen kommen.", blankPosition: 1, correctAnswer: "werde", hint: "Futur I: werden + Infinitiv" },
        { id: 2, sentence: "Du _____ das schaffen.", blankPosition: 1, correctAnswer: "wirst", hint: "werden: du wirst" },
        { id: 3, sentence: "Er _____ viel lernen.", blankPosition: 1, correctAnswer: "wird", hint: "werden: er wird" },
        { id: 4, sentence: "Wir _____ nach Berlin fahren.", blankPosition: 1, correctAnswer: "werden", hint: "werden: wir werden" },
        { id: 5, sentence: "Sie _____ uns besuchen.", blankPosition: 1, correctAnswer: "werden", hint: "werden: sie werden" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ Deutsch lernen.", blankPosition: 1, correctAnswer: "werde" },
      exampleAnswer: "werde",
      exampleExplanation: "Futur I = werden + Infinitiv. ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.",
    },
    12: {
      chapterTitle: "Alle Zeiten gemischt",
      exercises: [
        { id: 1, sentence: "Gestern _____ ich müde. (Präteritum)", blankPosition: 1, correctAnswer: "war", hint: "sein im Präteritum: ich war" },
        { id: 2, sentence: "Morgen _____ ich nach Berlin fahren. (Futur I)", blankPosition: 1, correctAnswer: "werde", hint: "Futur I: ich werde + Infinitiv" },
        { id: 3, sentence: "Ich _____ gestern Pizza gegessen. (Perfekt)", blankPosition: 1, correctAnswer: "habe", hint: "Perfekt: ich habe + Partizip II" },
        { id: 4, sentence: "Jetzt _____ ich Deutsch. (Präsens)", blankPosition: 1, correctAnswer: "lerne", hint: "Präsens: ich lerne" },
        { id: 5, sentence: "Wir _____ letztes Jahr nach Spanien geflogen. (Perfekt)", blankPosition: 1, correctAnswer: "sind", hint: "fliegen → Perfekt mit 'sein'" },
      ],
      exampleExercise: { id: 0, sentence: "Ich _____ jeden Tag zur Schule. (Präsens)", blankPosition: 1, correctAnswer: "gehe" },
      exampleAnswer: "gehe",
      exampleExplanation: "Präsens für regelmäßige Handlungen: ich gehe, du gehst, er geht...",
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
  const { recordCompletion } = useChapterProgress();

  const topic = topicId || "articles";
  const chapter = parseInt(chapterId || "1");
  
  const defaultExercises = exerciseData.articles[1];
  const chapterData = exerciseData[topic]?.[chapter] || defaultExercises;
  const topicTitle = topicTitles[topic] || "Artikel lernen";

  const handleComplete = (exerciseResults: { exerciseId: number; userAnswer: string; isCorrect: boolean }[]) => {
    setResults(exerciseResults);
    setShowCompletion(true);
    
    const total = exerciseResults.length;
    const correct = exerciseResults.filter(r => r.isCorrect).length;
    recordCompletion(topic, chapter, total, correct);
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
