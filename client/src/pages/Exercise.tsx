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
        { id: 6, sentence: "_____ Fisch schwimmt im Wasser.", blankPosition: 0, correctAnswer: "Der", hint: "Fisch ist maskulin." },
        { id: 7, sentence: "Wir füttern _____ Kaninchen.", blankPosition: 2, correctAnswer: "das", hint: "Akkusativ neutral: das → das" },
        { id: 8, sentence: "_____ Schmetterling fliegt zur Blume.", blankPosition: 0, correctAnswer: "Der", hint: "Schmetterling ist maskulin." },
        { id: 9, sentence: "_____ Schildkröte ist langsam.", blankPosition: 0, correctAnswer: "Die", hint: "Schildkröte ist feminin." },
        { id: 10, sentence: "Ich gebe _____ Hund Futter.", blankPosition: 2, correctAnswer: "dem", hint: "Dativ maskulin: der → dem" },
        { id: 11, sentence: "_____ Schwein liegt im Schlamm.", blankPosition: 0, correctAnswer: "Das", hint: "Schwein ist neutral." },
        { id: 12, sentence: "_____ Löwe brüllt laut.", blankPosition: 0, correctAnswer: "Der", hint: "Löwe ist maskulin." },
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
        { id: 6, sentence: "_____ Käse schmeckt gut.", blankPosition: 0, correctAnswer: "Der", hint: "Käse ist maskulin." },
        { id: 7, sentence: "Ich trinke _____ Saft.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 8, sentence: "_____ Suppe ist heiß.", blankPosition: 0, correctAnswer: "Die", hint: "Suppe ist feminin." },
        { id: 9, sentence: "_____ Ei ist gekocht.", blankPosition: 0, correctAnswer: "Das", hint: "Ei ist neutral." },
        { id: 10, sentence: "_____ Orange ist süß.", blankPosition: 0, correctAnswer: "Die", hint: "Orange ist feminin." },
        { id: 11, sentence: "Ich mag _____ Schokolade.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ feminin: die → die" },
        { id: 12, sentence: "_____ Salat ist gesund.", blankPosition: 0, correctAnswer: "Der", hint: "Salat ist maskulin." },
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
        { id: 6, sentence: "_____ Rock ist kurz.", blankPosition: 0, correctAnswer: "Der", hint: "Rock ist maskulin." },
        { id: 7, sentence: "Ich ziehe _____ Pullover an.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 8, sentence: "_____ Mütze ist warm.", blankPosition: 0, correctAnswer: "Die", hint: "Mütze ist feminin." },
        { id: 9, sentence: "_____ Socken sind bunt.", blankPosition: 0, correctAnswer: "Die", hint: "Plural: die Socken" },
        { id: 10, sentence: "Ich kaufe _____ Schal.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 11, sentence: "_____ Mantel hängt am Haken.", blankPosition: 0, correctAnswer: "Der", hint: "Mantel ist maskulin." },
        { id: 12, sentence: "_____ Handschuhe sind aus Leder.", blankPosition: 0, correctAnswer: "Die", hint: "Plural: die Handschuhe" },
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
        { id: 6, sentence: "_____ Lineal ist aus Plastik.", blankPosition: 0, correctAnswer: "Das", hint: "Lineal ist neutral." },
        { id: 7, sentence: "Ich öffne _____ Buch.", blankPosition: 2, correctAnswer: "das", hint: "Akkusativ neutral: das → das" },
        { id: 8, sentence: "_____ Füller schreibt gut.", blankPosition: 0, correctAnswer: "Der", hint: "Füller ist maskulin." },
        { id: 9, sentence: "_____ Mappe ist grün.", blankPosition: 0, correctAnswer: "Die", hint: "Mappe ist feminin." },
        { id: 10, sentence: "Ich lese _____ Text.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 11, sentence: "_____ Spitzer ist klein.", blankPosition: 0, correctAnswer: "Der", hint: "Spitzer ist maskulin." },
        { id: 12, sentence: "_____ Kreide ist weiß.", blankPosition: 0, correctAnswer: "Die", hint: "Kreide ist feminin." },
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
        { id: 6, sentence: "_____ Tante kommt zu Besuch.", blankPosition: 0, correctAnswer: "Die", hint: "Tante ist feminin." },
        { id: 7, sentence: "Ich helfe _____ Opa.", blankPosition: 2, correctAnswer: "dem", hint: "Dativ maskulin: der → dem" },
        { id: 8, sentence: "_____ Onkel wohnt in Berlin.", blankPosition: 0, correctAnswer: "Der", hint: "Onkel ist maskulin." },
        { id: 9, sentence: "_____ Baby schläft.", blankPosition: 0, correctAnswer: "Das", hint: "Baby ist neutral." },
        { id: 10, sentence: "_____ Cousine ist nett.", blankPosition: 0, correctAnswer: "Die", hint: "Cousine ist feminin." },
        { id: 11, sentence: "Ich besuche _____ Großeltern.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ Plural: die → die" },
        { id: 12, sentence: "_____ Cousin spielt Fußball.", blankPosition: 0, correctAnswer: "Der", hint: "Cousin ist maskulin." },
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
        { id: 6, sentence: "_____ Schrank ist groß.", blankPosition: 0, correctAnswer: "Der", hint: "Schrank ist maskulin." },
        { id: 7, sentence: "_____ Tür ist zu.", blankPosition: 0, correctAnswer: "Die", hint: "Tür ist feminin." },
        { id: 8, sentence: "Ich lege das Buch auf _____ Regal.", blankPosition: 5, correctAnswer: "das", hint: "Akkusativ neutral: das → das (Wohin?)" },
        { id: 9, sentence: "_____ Teppich liegt auf dem Boden.", blankPosition: 0, correctAnswer: "Der", hint: "Teppich ist maskulin." },
        { id: 10, sentence: "_____ Küche ist sauber.", blankPosition: 0, correctAnswer: "Die", hint: "Küche ist feminin." },
        { id: 11, sentence: "Ich öffne _____ Tür.", blankPosition: 2, correctAnswer: "die", hint: "Akkusativ feminin: die → die" },
        { id: 12, sentence: "_____ Zimmer ist hell.", blankPosition: 0, correctAnswer: "Das", hint: "Zimmer ist neutral." },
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
        { id: 6, sentence: "_____ Ohr hört gut.", blankPosition: 0, correctAnswer: "Das", hint: "Ohr ist neutral." },
        { id: 7, sentence: "_____ Arm ist lang.", blankPosition: 0, correctAnswer: "Der", hint: "Arm ist maskulin." },
        { id: 8, sentence: "Ich putze mir _____ Zähne.", blankPosition: 3, correctAnswer: "die", hint: "Plural: die Zähne" },
        { id: 9, sentence: "_____ Bein tut weh.", blankPosition: 0, correctAnswer: "Das", hint: "Bein ist neutral." },
        { id: 10, sentence: "_____ Mund ist offen.", blankPosition: 0, correctAnswer: "Der", hint: "Mund ist maskulin." },
        { id: 11, sentence: "_____ Zunge ist rosa.", blankPosition: 0, correctAnswer: "Die", hint: "Zunge ist feminin." },
        { id: 12, sentence: "Ich hebe _____ Arm.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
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
        { id: 6, sentence: "_____ Wolke ist grau.", blankPosition: 0, correctAnswer: "Die", hint: "Wolke ist feminin." },
        { id: 7, sentence: "_____ Meer ist blau.", blankPosition: 0, correctAnswer: "Das", hint: "Meer ist neutral." },
        { id: 8, sentence: "Ich wandere durch _____ Wald.", blankPosition: 3, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 9, sentence: "_____ Fluss fließt schnell.", blankPosition: 0, correctAnswer: "Der", hint: "Fluss ist maskulin." },
        { id: 10, sentence: "_____ Mond leuchtet in der Nacht.", blankPosition: 0, correctAnswer: "Der", hint: "Mond ist maskulin." },
        { id: 11, sentence: "_____ Stern funkelt am Himmel.", blankPosition: 0, correctAnswer: "Der", hint: "Stern ist maskulin." },
        { id: 12, sentence: "_____ Wetter ist schön.", blankPosition: 0, correctAnswer: "Das", hint: "Wetter ist neutral." },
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
        { id: 6, sentence: "_____ Arzt untersucht den Patienten.", blankPosition: 0, correctAnswer: "Der", hint: "Arzt ist maskulin." },
        { id: 7, sentence: "_____ Krankenschwester pflegt die Kranken.", blankPosition: 0, correctAnswer: "Die", hint: "Krankenschwester ist feminin." },
        { id: 8, sentence: "Ich helfe _____ Bäcker.", blankPosition: 2, correctAnswer: "dem", hint: "Dativ maskulin: der → dem" },
        { id: 9, sentence: "_____ Mechaniker repariert das Auto.", blankPosition: 0, correctAnswer: "Der", hint: "Mechaniker ist maskulin." },
        { id: 10, sentence: "_____ Verkäuferin ist freundlich.", blankPosition: 0, correctAnswer: "Die", hint: "Verkäuferin ist feminin." },
        { id: 11, sentence: "_____ Mädchen möchte Tierärztin werden.", blankPosition: 0, correctAnswer: "Das", hint: "Mädchen ist neutral." },
        { id: 12, sentence: "Ich besuche _____ Zahnarzt.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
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
        { id: 6, sentence: "_____ U-Bahn fährt unter der Erde.", blankPosition: 0, correctAnswer: "Die", hint: "U-Bahn ist feminin." },
        { id: 7, sentence: "_____ Schiff schwimmt auf dem Wasser.", blankPosition: 0, correctAnswer: "Das", hint: "Schiff ist neutral." },
        { id: 8, sentence: "Ich steige in _____ Bus.", blankPosition: 3, correctAnswer: "den", hint: "Akkusativ maskulin: der → den (Wohin?)" },
        { id: 9, sentence: "_____ Motorrad ist laut.", blankPosition: 0, correctAnswer: "Das", hint: "Motorrad ist neutral." },
        { id: 10, sentence: "_____ Taxi wartet vor dem Haus.", blankPosition: 0, correctAnswer: "Das", hint: "Taxi ist neutral." },
        { id: 11, sentence: "_____ Hubschrauber fliegt über die Stadt.", blankPosition: 0, correctAnswer: "Der", hint: "Hubschrauber ist maskulin." },
        { id: 12, sentence: "Wir fahren mit _____ Straßenbahn.", blankPosition: 3, correctAnswer: "der", hint: "Dativ feminin: die → der" },
      ],
      exampleExercise: { id: 0, sentence: "_____ Flugzeug fliegt hoch.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Flugzeug ist neutral.",
    },
    11: {
      chapterTitle: "Tiere - ein, eine",
      exercises: [
        { id: 1, sentence: "Ich sehe _____ Hund im Park.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 2, sentence: "Im Garten sitzt _____ Katze.", blankPosition: 3, correctAnswer: "eine", hint: "Nominativ feminin: eine" },
        { id: 3, sentence: "_____ Pferd steht auf der Wiese.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ neutral: ein" },
        { id: 4, sentence: "Wir haben _____ Vogel zu Hause.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 5, sentence: "_____ Maus läuft über den Boden.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 6, sentence: "Im Aquarium schwimmt _____ Fisch.", blankPosition: 3, correctAnswer: "ein", hint: "Nominativ maskulin: ein" },
        { id: 7, sentence: "Ich füttere _____ Kaninchen.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 8, sentence: "_____ Schmetterling fliegt vorbei.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ maskulin: ein" },
        { id: 9, sentence: "Im Zoo lebt _____ Elefant.", blankPosition: 3, correctAnswer: "ein", hint: "Nominativ maskulin: ein" },
        { id: 10, sentence: "Ich möchte _____ Hamster haben.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 11, sentence: "_____ Schildkröte kriecht langsam.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 12, sentence: "Das ist _____ Schwein.", blankPosition: 2, correctAnswer: "ein", hint: "Nominativ neutral: ein" },
      ],
      exampleExercise: { id: 0, sentence: "Dort sitzt _____ Hase.", blankPosition: 2, correctAnswer: "ein" },
      exampleAnswer: "ein",
      exampleExplanation: "'Ein' ist der unbestimmte Artikel für maskuline Wörter im Nominativ. Hase ist maskulin.",
    },
    12: {
      chapterTitle: "Essen - ein, eine",
      exercises: [
        { id: 1, sentence: "Ich esse _____ Apfel.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 2, sentence: "Auf dem Tisch liegt _____ Banane.", blankPosition: 4, correctAnswer: "eine", hint: "Nominativ feminin: eine" },
        { id: 3, sentence: "_____ Brot liegt im Korb.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ neutral: ein" },
        { id: 4, sentence: "Ich trinke _____ Glas Milch.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 5, sentence: "Sie isst _____ Orange.", blankPosition: 2, correctAnswer: "eine", hint: "Akkusativ feminin: eine → eine" },
        { id: 6, sentence: "_____ Kuchen steht auf dem Tisch.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ maskulin: ein" },
        { id: 7, sentence: "Ich möchte _____ Eis.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 8, sentence: "_____ Suppe dampft in der Schüssel.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 9, sentence: "Er kauft _____ Apfelkuchen.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 10, sentence: "_____ Ei liegt im Nest.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ neutral: ein" },
        { id: 11, sentence: "Ich bestelle _____ Pizza.", blankPosition: 2, correctAnswer: "eine", hint: "Akkusativ feminin: eine → eine" },
        { id: 12, sentence: "_____ Salat ist im Kühlschrank.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ maskulin: ein" },
      ],
      exampleExercise: { id: 0, sentence: "Ich nehme _____ Birne.", blankPosition: 2, correctAnswer: "eine" },
      exampleAnswer: "eine",
      exampleExplanation: "'Eine' ist der unbestimmte Artikel für feminine Wörter. Birne ist feminin.",
    },
    13: {
      chapterTitle: "Im Alltag - ein, eine",
      exercises: [
        { id: 1, sentence: "Ich brauche _____ Stift.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 2, sentence: "Auf dem Schreibtisch liegt _____ Buch.", blankPosition: 4, correctAnswer: "ein", hint: "Nominativ neutral: ein" },
        { id: 3, sentence: "_____ Lampe leuchtet hell.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 4, sentence: "Er trägt _____ Jacke.", blankPosition: 2, correctAnswer: "eine", hint: "Akkusativ feminin: eine → eine" },
        { id: 5, sentence: "_____ Stuhl steht am Fenster.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ maskulin: ein" },
        { id: 6, sentence: "Ich kaufe _____ Geschenk.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 7, sentence: "_____ Tasche hängt am Haken.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 8, sentence: "Sie hat _____ Fahrrad.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 9, sentence: "_____ Computer steht auf dem Tisch.", blankPosition: 0, correctAnswer: "Ein", hint: "Nominativ maskulin: ein" },
        { id: 10, sentence: "Ich suche _____ Schlüssel.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 11, sentence: "_____ Blume steht in der Vase.", blankPosition: 0, correctAnswer: "Eine", hint: "Nominativ feminin: eine" },
        { id: 12, sentence: "Er bringt _____ Ball.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
      ],
      exampleExercise: { id: 0, sentence: "Dort steht _____ Tisch.", blankPosition: 2, correctAnswer: "ein" },
      exampleAnswer: "ein",
      exampleExplanation: "'Ein' ist der unbestimmte Artikel für maskuline Wörter im Nominativ. Tisch ist maskulin.",
    },
    14: {
      chapterTitle: "Gemischt - der/die/das oder ein/eine",
      exercises: [
        { id: 1, sentence: "_____ Hund ist braun. (bestimmt)", blankPosition: 0, correctAnswer: "Der", hint: "Bestimmter Artikel maskulin: der" },
        { id: 2, sentence: "Ich sehe _____ Katze. (unbestimmt)", blankPosition: 2, correctAnswer: "eine", hint: "Unbestimmter Artikel feminin Akkusativ: eine" },
        { id: 3, sentence: "_____ Auto fährt schnell. (bestimmt)", blankPosition: 0, correctAnswer: "Das", hint: "Bestimmter Artikel neutral: das" },
        { id: 4, sentence: "Er kauft _____ Buch. (unbestimmt)", blankPosition: 2, correctAnswer: "ein", hint: "Unbestimmter Artikel neutral Akkusativ: ein" },
        { id: 5, sentence: "_____ Schule ist groß. (bestimmt)", blankPosition: 0, correctAnswer: "Die", hint: "Bestimmter Artikel feminin: die" },
        { id: 6, sentence: "Dort steht _____ Baum. (unbestimmt)", blankPosition: 2, correctAnswer: "ein", hint: "Unbestimmter Artikel maskulin Nominativ: ein" },
        { id: 7, sentence: "Ich mag _____ Blume. (bestimmt)", blankPosition: 2, correctAnswer: "die", hint: "Bestimmter Artikel feminin Akkusativ: die" },
        { id: 8, sentence: "_____ Kind spielt draußen. (unbestimmt)", blankPosition: 0, correctAnswer: "Ein", hint: "Unbestimmter Artikel neutral Nominativ: ein" },
        { id: 9, sentence: "Er liest _____ Zeitung. (bestimmt)", blankPosition: 2, correctAnswer: "die", hint: "Bestimmter Artikel feminin Akkusativ: die" },
        { id: 10, sentence: "Ich habe _____ Bruder. (unbestimmt)", blankPosition: 2, correctAnswer: "einen", hint: "Unbestimmter Artikel maskulin Akkusativ: einen" },
        { id: 11, sentence: "_____ Haus ist alt. (bestimmt)", blankPosition: 0, correctAnswer: "Das", hint: "Bestimmter Artikel neutral: das" },
        { id: 12, sentence: "Sie malt _____ Bild. (unbestimmt)", blankPosition: 2, correctAnswer: "ein", hint: "Unbestimmter Artikel neutral Akkusativ: ein" },
      ],
      exampleExercise: { id: 0, sentence: "_____ Vogel singt. (bestimmt)", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "Bestimmter Artikel für bekannte Dinge: der, die, das. Unbestimmter Artikel für unbekannte: ein, eine.",
    },
    15: {
      chapterTitle: "Spielzeug und Hobbys",
      exercises: [
        { id: 1, sentence: "_____ Ball rollt über den Boden.", blankPosition: 0, correctAnswer: "Der", hint: "Ball ist maskulin." },
        { id: 2, sentence: "_____ Puppe sitzt auf dem Regal.", blankPosition: 0, correctAnswer: "Die", hint: "Puppe ist feminin." },
        { id: 3, sentence: "_____ Puzzle ist schwierig.", blankPosition: 0, correctAnswer: "Das", hint: "Puzzle ist neutral." },
        { id: 4, sentence: "Ich spiele mit _____ Teddy.", blankPosition: 3, correctAnswer: "dem", hint: "Dativ maskulin: der → dem" },
        { id: 5, sentence: "_____ Spielzeugauto ist schnell.", blankPosition: 0, correctAnswer: "Das", hint: "Spielzeugauto ist neutral." },
        { id: 6, sentence: "_____ Lego liegt überall.", blankPosition: 0, correctAnswer: "Das", hint: "Lego ist neutral." },
        { id: 7, sentence: "Ich baue _____ Turm.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 8, sentence: "_____ Drachen fliegt am Himmel.", blankPosition: 0, correctAnswer: "Der", hint: "Drachen ist maskulin." },
        { id: 9, sentence: "_____ Gitarre macht schöne Musik.", blankPosition: 0, correctAnswer: "Die", hint: "Gitarre ist feminin." },
        { id: 10, sentence: "Er hat _____ Skateboard.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 11, sentence: "_____ Würfel zeigt eine Sechs.", blankPosition: 0, correctAnswer: "Der", hint: "Würfel ist maskulin." },
        { id: 12, sentence: "_____ Karte liegt auf dem Tisch.", blankPosition: 0, correctAnswer: "Die", hint: "Karte ist feminin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Spielzeug ist bunt.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Spielzeug ist neutral.",
    },
    16: {
      chapterTitle: "Wetter und Jahreszeiten",
      exercises: [
        { id: 1, sentence: "_____ Sonne scheint hell.", blankPosition: 0, correctAnswer: "Die", hint: "Sonne ist feminin." },
        { id: 2, sentence: "_____ Regen fällt vom Himmel.", blankPosition: 0, correctAnswer: "Der", hint: "Regen ist maskulin." },
        { id: 3, sentence: "_____ Gewitter kommt näher.", blankPosition: 0, correctAnswer: "Das", hint: "Gewitter ist neutral." },
        { id: 4, sentence: "Im Winter fällt _____ Schnee.", blankPosition: 3, correctAnswer: "der", hint: "Schnee ist maskulin." },
        { id: 5, sentence: "_____ Wind weht stark.", blankPosition: 0, correctAnswer: "Der", hint: "Wind ist maskulin." },
        { id: 6, sentence: "_____ Wolke ist grau.", blankPosition: 0, correctAnswer: "Die", hint: "Wolke ist feminin." },
        { id: 7, sentence: "_____ Frühling bringt Blumen.", blankPosition: 0, correctAnswer: "Der", hint: "Frühling ist maskulin." },
        { id: 8, sentence: "_____ Sommer ist warm.", blankPosition: 0, correctAnswer: "Der", hint: "Sommer ist maskulin." },
        { id: 9, sentence: "Im _____ fallen die Blätter.", blankPosition: 1, correctAnswer: "Herbst", hint: "Herbst ist maskulin: der Herbst" },
        { id: 10, sentence: "_____ Winter ist kalt.", blankPosition: 0, correctAnswer: "Der", hint: "Winter ist maskulin." },
        { id: 11, sentence: "Ich sehe _____ Regenbogen.", blankPosition: 2, correctAnswer: "einen", hint: "Akkusativ maskulin: ein → einen" },
        { id: 12, sentence: "_____ Nebel liegt über dem Tal.", blankPosition: 0, correctAnswer: "Der", hint: "Nebel ist maskulin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Wetter ist schön.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Wetter ist neutral.",
    },
    17: {
      chapterTitle: "Gebäude und Orte",
      exercises: [
        { id: 1, sentence: "_____ Schule ist groß.", blankPosition: 0, correctAnswer: "Die", hint: "Schule ist feminin." },
        { id: 2, sentence: "_____ Krankenhaus liegt am Stadtrand.", blankPosition: 0, correctAnswer: "Das", hint: "Krankenhaus ist neutral." },
        { id: 3, sentence: "_____ Kirche hat einen hohen Turm.", blankPosition: 0, correctAnswer: "Die", hint: "Kirche ist feminin." },
        { id: 4, sentence: "Ich gehe in _____ Supermarkt.", blankPosition: 3, correctAnswer: "den", hint: "Akkusativ maskulin: der → den (Wohin?)" },
        { id: 5, sentence: "_____ Rathaus steht am Marktplatz.", blankPosition: 0, correctAnswer: "Das", hint: "Rathaus ist neutral." },
        { id: 6, sentence: "_____ Bahnhof ist voll.", blankPosition: 0, correctAnswer: "Der", hint: "Bahnhof ist maskulin." },
        { id: 7, sentence: "_____ Bibliothek hat viele Bücher.", blankPosition: 0, correctAnswer: "Die", hint: "Bibliothek ist feminin." },
        { id: 8, sentence: "Wir besuchen _____ Museum.", blankPosition: 2, correctAnswer: "das", hint: "Akkusativ neutral: das → das" },
        { id: 9, sentence: "_____ Spielplatz ist neu.", blankPosition: 0, correctAnswer: "Der", hint: "Spielplatz ist maskulin." },
        { id: 10, sentence: "_____ Schwimmbad öffnet um 9 Uhr.", blankPosition: 0, correctAnswer: "Das", hint: "Schwimmbad ist neutral." },
        { id: 11, sentence: "_____ Bank ist geschlossen.", blankPosition: 0, correctAnswer: "Die", hint: "Bank ist feminin." },
        { id: 12, sentence: "Er arbeitet in _____ Fabrik.", blankPosition: 3, correctAnswer: "einer", hint: "Dativ feminin unbestimmt: eine → einer" },
      ],
      exampleExercise: { id: 0, sentence: "_____ Haus ist alt.", blankPosition: 0, correctAnswer: "Das" },
      exampleAnswer: "Das",
      exampleExplanation: "'Das' ist der bestimmte Artikel für neutrale Wörter. Haus ist neutral.",
    },
    18: {
      chapterTitle: "Sport und Freizeit",
      exercises: [
        { id: 1, sentence: "_____ Fußball liegt auf dem Rasen.", blankPosition: 0, correctAnswer: "Der", hint: "Fußball ist maskulin." },
        { id: 2, sentence: "_____ Schwimmen macht Spaß.", blankPosition: 0, correctAnswer: "Das", hint: "Schwimmen ist neutral." },
        { id: 3, sentence: "_____ Mannschaft spielt gut.", blankPosition: 0, correctAnswer: "Die", hint: "Mannschaft ist feminin." },
        { id: 4, sentence: "Ich spiele _____ Tennis.", blankPosition: 2, correctAnswer: "das", hint: "Tennis ist neutral." },
        { id: 5, sentence: "_____ Tor ist groß.", blankPosition: 0, correctAnswer: "Das", hint: "Tor ist neutral." },
        { id: 6, sentence: "_____ Trainer gibt Anweisungen.", blankPosition: 0, correctAnswer: "Der", hint: "Trainer ist maskulin." },
        { id: 7, sentence: "Er wirft _____ Basketball.", blankPosition: 2, correctAnswer: "den", hint: "Akkusativ maskulin: der → den" },
        { id: 8, sentence: "_____ Medaille ist aus Gold.", blankPosition: 0, correctAnswer: "Die", hint: "Medaille ist feminin." },
        { id: 9, sentence: "_____ Stadion ist ausverkauft.", blankPosition: 0, correctAnswer: "Das", hint: "Stadion ist neutral." },
        { id: 10, sentence: "_____ Schiedsrichter pfeift.", blankPosition: 0, correctAnswer: "Der", hint: "Schiedsrichter ist maskulin." },
        { id: 11, sentence: "Sie schießt _____ Tor.", blankPosition: 2, correctAnswer: "ein", hint: "Akkusativ neutral: ein → ein" },
        { id: 12, sentence: "_____ Pokal steht in der Vitrine.", blankPosition: 0, correctAnswer: "Der", hint: "Pokal ist maskulin." },
      ],
      exampleExercise: { id: 0, sentence: "_____ Sport ist gesund.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "'Der' ist der bestimmte Artikel für maskuline Wörter. Sport ist maskulin.",
    },
    19: {
      chapterTitle: "Alle Artikel - Abschlusstest",
      exercises: [
        { id: 1, sentence: "_____ Sonne scheint heute.", blankPosition: 0, correctAnswer: "Die", hint: "Sonne ist feminin → die" },
        { id: 2, sentence: "Ich habe _____ Hund gesehen.", blankPosition: 2, correctAnswer: "einen", hint: "Unbestimmt, Akkusativ maskulin → einen" },
        { id: 3, sentence: "_____ Mond ist hell.", blankPosition: 0, correctAnswer: "Der", hint: "Mond ist maskulin → der" },
        { id: 4, sentence: "Er baut _____ Haus.", blankPosition: 2, correctAnswer: "ein", hint: "Unbestimmt, Akkusativ neutral → ein" },
        { id: 5, sentence: "_____ Musik ist laut.", blankPosition: 0, correctAnswer: "Die", hint: "Musik ist feminin → die" },
        { id: 6, sentence: "Sie kauft _____ Kleid.", blankPosition: 2, correctAnswer: "ein", hint: "Unbestimmt, Akkusativ neutral → ein" },
        { id: 7, sentence: "_____ Film ist spannend.", blankPosition: 0, correctAnswer: "Der", hint: "Film ist maskulin → der" },
        { id: 8, sentence: "Ich brauche _____ Schere.", blankPosition: 2, correctAnswer: "eine", hint: "Unbestimmt, Akkusativ feminin → eine" },
        { id: 9, sentence: "_____ Fenster ist offen.", blankPosition: 0, correctAnswer: "Das", hint: "Fenster ist neutral → das" },
        { id: 10, sentence: "Er sucht _____ Freund.", blankPosition: 2, correctAnswer: "einen", hint: "Unbestimmt, Akkusativ maskulin → einen" },
        { id: 11, sentence: "_____ Wetter ist schön.", blankPosition: 0, correctAnswer: "Das", hint: "Wetter ist neutral → das" },
        { id: 12, sentence: "Wir brauchen _____ Idee.", blankPosition: 2, correctAnswer: "eine", hint: "Unbestimmt, Akkusativ feminin → eine" },
      ],
      exampleExercise: { id: 0, sentence: "_____ Stern leuchtet.", blankPosition: 0, correctAnswer: "Der" },
      exampleAnswer: "Der",
      exampleExplanation: "Stern ist maskulin, daher 'der Stern' (bestimmt) oder 'ein Stern' (unbestimmt).",
    },
  },
  prepositions: {
    1: {
      chapterTitle: "Wo ist was? (in, an, auf, unter, über, neben, vor, hinter, zwischen)",
      exercises: [
        { id: 1, sentence: "Die Katze sitzt _____ dem Stuhl.", blankPosition: 3, correctAnswer: "auf", alternatives: ["unter", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 2, sentence: "Der Ball liegt _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", alternatives: ["unter", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 3, sentence: "Das Buch steht _____ der Lampe.", blankPosition: 3, correctAnswer: "neben", alternatives: ["auf", "unter"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 4, sentence: "Das Bild hängt _____ dem Sofa.", blankPosition: 3, correctAnswer: "über", alternatives: ["neben"], hint: "'Über' oder 'neben' sind möglich" },
        { id: 5, sentence: "Die Schuhe stehen _____ dem Bett.", blankPosition: 3, correctAnswer: "unter", alternatives: ["neben"], hint: "'Unter' oder 'neben' sind möglich" },
        { id: 6, sentence: "Der Hund liegt _____ dem Teppich.", blankPosition: 3, correctAnswer: "auf", alternatives: ["neben"], hint: "'Auf' oder 'neben' sind möglich" },
        { id: 7, sentence: "Die Maus versteckt sich _____ dem Schrank.", blankPosition: 4, correctAnswer: "unter", alternatives: ["neben"], hint: "'Unter' oder 'neben' sind möglich" },
        { id: 8, sentence: "Das Glas steht _____ der Flasche.", blankPosition: 3, correctAnswer: "neben", hint: "'Neben' für Dinge, die nebeneinander stehen." },
        { id: 9, sentence: "Die Lampe hängt _____ dem Tisch.", blankPosition: 3, correctAnswer: "über", hint: "'Über' für Dinge, die höher sind." },
        { id: 10, sentence: "Der Teddybär sitzt _____ dem Bett.", blankPosition: 3, correctAnswer: "auf", alternatives: ["neben", "unter"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 11, sentence: "Die Tasche liegt _____ dem Stuhl.", blankPosition: 3, correctAnswer: "unter", alternatives: ["auf", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
        { id: 12, sentence: "Das Spielzeug ist _____ dem Sofa.", blankPosition: 3, correctAnswer: "unter", alternatives: ["auf", "neben"], hint: "Alle Ortsangaben sind hier möglich: auf, unter, neben" },
      ],
      exampleExercise: { id: 0, sentence: "Die Tasse steht _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf" },
      exampleAnswer: "auf",
      exampleExplanation: "'Auf', 'unter' oder 'neben' - je nachdem wo die Tasse ist. Hier: auf dem Tisch.",
    },
    2: {
      chapterTitle: "Im Haus (in, an, auf, zum, zur, neben, über, unter, aus, nach)",
      exercises: [
        { id: 1, sentence: "Das Bild hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Dinge, die an einer senkrechten Fläche befestigt sind." },
        { id: 2, sentence: "Die Bücher stehen _____ dem Regal.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Dinge, die sich innerhalb eines Möbelstücks befinden." },
        { id: 3, sentence: "Die Lampe steht _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' für Dinge, die oben drauf liegen." },
        { id: 4, sentence: "Der Teppich liegt _____ dem Boden.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' für Dinge, die auf einer Fläche liegen." },
        { id: 5, sentence: "Die Kinder spielen _____ dem Garten.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Orte, in denen man sich aufhält." },
        { id: 6, sentence: "Die Kleidung ist _____ dem Schrank.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Dinge, die sich innerhalb eines Möbelstücks befinden." },
        { id: 7, sentence: "Der Spiegel hängt _____ der Tür.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Dinge, die an einer Fläche befestigt sind." },
        { id: 8, sentence: "Die Katze schläft _____ dem Sofa.", blankPosition: 3, correctAnswer: "auf", alternatives: ["in"], hint: "'Auf' oder 'in' sind möglich" },
        { id: 9, sentence: "Das Poster hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Dinge, die an einer Wand befestigt sind." },
        { id: 10, sentence: "Die Spielsachen liegen _____ der Kiste.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Dinge, die sich in einem Behälter befinden." },
        { id: 11, sentence: "Der Kalender hängt _____ der Küche.", blankPosition: 3, correctAnswer: "in", hint: "'In' für Räume, in denen sich etwas befindet." },
        { id: 12, sentence: "Die Vase steht _____ dem Fenster.", blankPosition: 3, correctAnswer: "auf", alternatives: ["an"], hint: "'Auf' oder 'an' sind möglich" },
      ],
      exampleExercise: { id: 0, sentence: "Die Uhr hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an" },
      exampleAnswer: "an",
      exampleExplanation: "'An' benutzt man für Dinge, die an einer Wand oder Oberfläche befestigt sind.",
    },
    3: {
      chapterTitle: "In der Stadt (durch, um, entlang, an, bei, gegenüber, bis)",
      exercises: [
        { id: 1, sentence: "Wir gehen _____ den Park.", blankPosition: 2, correctAnswer: "durch", hint: "'Durch' bedeutet, dass man einen Ort durchquert." },
        { id: 2, sentence: "Die Kinder laufen _____ das Haus.", blankPosition: 3, correctAnswer: "um", hint: "'Um' bedeutet herum, im Kreis." },
        { id: 3, sentence: "Wir spazieren den Fluss _____.", blankPosition: 4, correctAnswer: "entlang", hint: "'Entlang' bedeutet neben etwas her, parallel." },
        { id: 4, sentence: "Der Bus fährt _____ die Stadt.", blankPosition: 3, correctAnswer: "durch", hint: "'Durch' für Bewegung von einer Seite zur anderen." },
        { id: 5, sentence: "Wir fahren die Straße _____.", blankPosition: 4, correctAnswer: "entlang", hint: "'Entlang' für Bewegung parallel zu etwas." },
        { id: 6, sentence: "Der Zug fährt _____ den Tunnel.", blankPosition: 3, correctAnswer: "durch", hint: "'Durch' für Bewegung von einer Seite zur anderen." },
        { id: 7, sentence: "Die Kinder tanzen _____ den Baum.", blankPosition: 3, correctAnswer: "um", hint: "'Um' bedeutet herum, im Kreis." },
        { id: 8, sentence: "Wir wandern _____ den Wald.", blankPosition: 2, correctAnswer: "durch", hint: "'Durch' für Bewegung von einer Seite zur anderen." },
        { id: 9, sentence: "Der Jogger läuft den See _____.", blankPosition: 5, correctAnswer: "entlang", hint: "'Entlang' für Bewegung parallel zu etwas." },
        { id: 10, sentence: "Die Enten schwimmen _____ den Teich.", blankPosition: 3, correctAnswer: "durch", alternatives: ["um"], hint: "'Durch' oder 'um' sind möglich" },
        { id: 11, sentence: "Wir gehen _____ die Ecke.", blankPosition: 2, correctAnswer: "um", hint: "'Um' für eine Bewegung um etwas herum." },
        { id: 12, sentence: "Der Radfahrer fährt den Weg _____.", blankPosition: 5, correctAnswer: "entlang", hint: "'Entlang' für Bewegung parallel zu etwas." },
      ],
      exampleExercise: { id: 0, sentence: "Das Auto fährt _____ den Tunnel.", blankPosition: 3, correctAnswer: "durch" },
      exampleAnswer: "durch",
      exampleExplanation: "'Durch' benutzt man, wenn man etwas von einer Seite zur anderen durchquert.",
    },
    4: {
      chapterTitle: "Zeit (vor, nach, während, seit, bis, um, ab, gegen)",
      exercises: [
        { id: 1, sentence: "_____ dem Frühstück gehe ich zur Schule.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' bedeutet zeitlich danach." },
        { id: 2, sentence: "_____ dem Unterricht spielen wir Fußball.", blankPosition: 0, correctAnswer: "Nach", alternatives: ["Vor"], hint: "'Nach' oder 'Vor' - beides ist grammatisch richtig." },
        { id: 3, sentence: "_____ des Films esse ich Popcorn.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' bedeutet gleichzeitig." },
        { id: 4, sentence: "_____ dem Essen wasche ich mir die Hände.", blankPosition: 0, correctAnswer: "Vor", hint: "'Vor' bedeutet zeitlich davor." },
        { id: 5, sentence: "_____ der Pause reden wir miteinander.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' für Aktionen, die gleichzeitig passieren." },
        { id: 6, sentence: "_____ dem Schlafen putze ich mir die Zähne.", blankPosition: 0, correctAnswer: "Vor", hint: "'Vor' bedeutet zeitlich davor." },
        { id: 7, sentence: "_____ der Arbeit ruhe ich mich aus.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' bedeutet zeitlich danach." },
        { id: 8, sentence: "_____ des Spiels jubeln die Fans.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' bedeutet gleichzeitig." },
        { id: 9, sentence: "_____ dem Sport dusche ich.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' bedeutet zeitlich danach." },
        { id: 10, sentence: "_____ dem Test lerne ich viel.", blankPosition: 0, correctAnswer: "Vor", hint: "'Vor' bedeutet zeitlich davor." },
        { id: 11, sentence: "_____ der Reise packe ich meinen Koffer.", blankPosition: 0, correctAnswer: "Vor", hint: "'Vor' bedeutet zeitlich davor." },
        { id: 12, sentence: "_____ des Konzerts ist es sehr laut.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' bedeutet gleichzeitig." },
      ],
      exampleExercise: { id: 0, sentence: "_____ der Schule mache ich Hausaufgaben.", blankPosition: 0, correctAnswer: "Nach" },
      exampleAnswer: "Nach",
      exampleExplanation: "'Nach' bedeutet, dass etwas zeitlich später passiert.",
    },
    5: {
      chapterTitle: "Bewegung (zu, von, nach, aus, in, durch, über, um)",
      exercises: [
        { id: 1, sentence: "Ich gehe _____ Schule.", blankPosition: 2, correctAnswer: "zur", hint: "'Zur' = zu + der (feminin)" },
        { id: 2, sentence: "Wir fahren _____ Berlin.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Städte und Länder ohne Artikel." },
        { id: 3, sentence: "Er kommt _____ der Arbeit.", blankPosition: 2, correctAnswer: "von", hint: "'Von' für Herkunft/Ausgangspunkt." },
        { id: 4, sentence: "Sie geht _____ Arzt.", blankPosition: 2, correctAnswer: "zum", hint: "'Zum' = zu + dem (maskulin)" },
        { id: 5, sentence: "Wir fliegen _____ Spanien.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Länder ohne Artikel." },
        { id: 6, sentence: "Ich laufe _____ Bäckerei.", blankPosition: 2, correctAnswer: "zur", hint: "'Zur' = zu + der (feminin)" },
        { id: 7, sentence: "Sie kommt _____ der Schule.", blankPosition: 2, correctAnswer: "von", hint: "'Von' für Herkunft/Ausgangspunkt." },
        { id: 8, sentence: "Wir reisen _____ Italien.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Länder ohne Artikel." },
        { id: 9, sentence: "Er fährt _____ Bahnhof.", blankPosition: 2, correctAnswer: "zum", hint: "'Zum' = zu + dem (maskulin)" },
        { id: 10, sentence: "Ich gehe _____ Schwimmbad.", blankPosition: 2, correctAnswer: "zum", hint: "'Zum' = zu + dem (neutral → dem)" },
        { id: 11, sentence: "Das Paket kommt _____ Deutschland.", blankPosition: 3, correctAnswer: "aus", hint: "'Aus' für Herkunft aus einem Land." },
        { id: 12, sentence: "Wir fahren _____ Hause.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach Hause' ist eine feste Wendung." },
      ],
      exampleExercise: { id: 0, sentence: "Ich fahre _____ Supermarkt.", blankPosition: 2, correctAnswer: "zum" },
      exampleAnswer: "zum",
      exampleExplanation: "'Zum' ist die Kurzform von 'zu dem'. Supermarkt ist maskulin.",
    },
    6: {
      chapterTitle: "Mit wem? (mit, ohne, für, gegen, bei, außer, statt)",
      exercises: [
        { id: 1, sentence: "Ich spiele _____ meinem Freund.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' für Begleitung." },
        { id: 2, sentence: "Das Geschenk ist _____ meine Mutter.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ für den Empfänger." },
        { id: 3, sentence: "Er geht _____ seine Schwester zur Party.", blankPosition: 2, correctAnswer: "ohne", alternatives: ["mit"], hint: "'Ohne' oder 'mit' - beides ist grammatisch richtig." },
        { id: 4, sentence: "Wir essen _____ der ganzen Familie.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
        { id: 5, sentence: "_____ dich ist alles langweilig.", blankPosition: 0, correctAnswer: "Ohne", hint: "'Ohne' + Akkusativ für Abwesenheit." },
        { id: 6, sentence: "Ich lerne _____ meiner Schwester.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
        { id: 7, sentence: "Der Kuchen ist _____ meinen Bruder.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ für den Empfänger." },
        { id: 8, sentence: "Sie geht _____ ihren Regenschirm aus.", blankPosition: 2, correctAnswer: "ohne", hint: "'Ohne' + Akkusativ für Abwesenheit." },
        { id: 9, sentence: "Wir spielen _____ unseren Freunden.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
        { id: 10, sentence: "Die Blumen sind _____ dich.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ für den Empfänger." },
        { id: 11, sentence: "Er kommt _____ sein Handy nicht zurecht.", blankPosition: 2, correctAnswer: "ohne", hint: "'Ohne' + Akkusativ für Abwesenheit." },
        { id: 12, sentence: "Ich fahre _____ meinen Eltern in den Urlaub.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
      ],
      exampleExercise: { id: 0, sentence: "Ich gehe _____ meiner Schwester ins Kino.", blankPosition: 2, correctAnswer: "mit" },
      exampleAnswer: "mit",
      exampleExplanation: "'Mit' benutzt man, um Begleitung auszudrücken. 'Mit' verlangt den Dativ.",
    },
    7: {
      chapterTitle: "Wechselpräpositionen (in, an, auf, unter, über, vor, hinter, neben, zwischen)",
      exercises: [
        { id: 1, sentence: "Das Buch liegt auf _____ Tisch. (Dativ)", blankPosition: 3, correctAnswer: "dem", hint: "Dativ maskulin: der → dem (Wo? - Ort)" },
        { id: 2, sentence: "Ich lege das Buch auf _____ Tisch. (Akkusativ)", blankPosition: 4, correctAnswer: "den", hint: "Akkusativ maskulin: der → den (Wohin? - Bewegung)" },
        { id: 3, sentence: "Die Katze springt auf _____ Sofa. (Akkusativ)", blankPosition: 4, correctAnswer: "das", hint: "Akkusativ neutral: das → das (Wohin? - Bewegung)" },
        { id: 4, sentence: "Die Katze schläft auf _____ Sofa. (Dativ)", blankPosition: 4, correctAnswer: "dem", hint: "Dativ neutral: das → dem (Wo? - Ort)" },
        { id: 5, sentence: "Ich hänge das Bild an _____ Wand. (Akkusativ)", blankPosition: 5, correctAnswer: "die", hint: "Akkusativ feminin: die → die (Wohin? - Bewegung)" },
        { id: 6, sentence: "Das Bild hängt an _____ Wand. (Dativ)", blankPosition: 4, correctAnswer: "der", hint: "Dativ feminin: die → der (Wo? - Ort)" },
        { id: 7, sentence: "Der Ball rollt unter _____ Schrank. (Akkusativ)", blankPosition: 4, correctAnswer: "den", hint: "Akkusativ maskulin: der → den (Wohin? - Bewegung)" },
        { id: 8, sentence: "Die Maus sitzt unter _____ Schrank. (Dativ)", blankPosition: 4, correctAnswer: "dem", hint: "Dativ maskulin: der → dem (Wo? - Ort)" },
        { id: 9, sentence: "Ich stelle die Vase neben _____ Lampe. (Akkusativ)", blankPosition: 4, correctAnswer: "die", hint: "Akkusativ feminin: die → die (Wohin? - Bewegung)" },
        { id: 10, sentence: "Die Vase steht neben _____ Lampe. (Dativ)", blankPosition: 4, correctAnswer: "der", hint: "Dativ feminin: die → der (Wo? - Ort)" },
        { id: 11, sentence: "Er geht in _____ Küche. (Akkusativ)", blankPosition: 3, correctAnswer: "die", hint: "Akkusativ feminin: die → die (Wohin? - Bewegung)" },
        { id: 12, sentence: "Er ist in _____ Küche. (Dativ)", blankPosition: 3, correctAnswer: "der", hint: "Dativ feminin: die → der (Wo? - Ort)" },
      ],
      exampleExercise: { id: 0, sentence: "Der Hund liegt unter _____ Tisch. (Dativ)", blankPosition: 4, correctAnswer: "dem" },
      exampleAnswer: "dem",
      exampleExplanation: "Bei Wechselpräpositionen: Wo? → Dativ, Wohin? → Akkusativ. Hier: Wo liegt der Hund? → Dativ.",
    },
    8: {
      chapterTitle: "Gemischte Übungen (alle Präpositionen)",
      exercises: [
        { id: 1, sentence: "Wir fahren _____ dem Auto zur Schule.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' für Transportmittel." },
        { id: 2, sentence: "Das Geschenk ist _____ dich.", blankPosition: 3, correctAnswer: "für", hint: "'Für' + Akkusativ." },
        { id: 3, sentence: "_____ dem Essen gehen wir spazieren.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' für zeitlich danach." },
        { id: 4, sentence: "Die Kinder laufen _____ den Park.", blankPosition: 3, correctAnswer: "durch", hint: "'Durch' für Durchqueren." },
        { id: 5, sentence: "Das Bild hängt _____ der Wand.", blankPosition: 3, correctAnswer: "an", hint: "'An' für Befestigung an senkrechter Fläche." },
        { id: 6, sentence: "Ich gehe _____ Schule.", blankPosition: 2, correctAnswer: "zur", hint: "'Zur' = zu + der (feminin)" },
        { id: 7, sentence: "Das Buch liegt _____ dem Tisch.", blankPosition: 3, correctAnswer: "auf", hint: "'Auf' für Dinge, die oben drauf liegen." },
        { id: 8, sentence: "Wir spielen _____ unseren Freunden.", blankPosition: 2, correctAnswer: "mit", hint: "'Mit' + Dativ für Begleitung." },
        { id: 9, sentence: "_____ dem Sport bin ich müde.", blankPosition: 0, correctAnswer: "Nach", hint: "'Nach' für zeitlich danach." },
        { id: 10, sentence: "Die Katze versteckt sich _____ dem Sofa.", blankPosition: 4, correctAnswer: "unter", alternatives: ["hinter"], hint: "'Unter' oder 'hinter' sind möglich" },
        { id: 11, sentence: "Ich fahre _____ Italien.", blankPosition: 2, correctAnswer: "nach", hint: "'Nach' für Länder ohne Artikel." },
        { id: 12, sentence: "_____ des Films esse ich Popcorn.", blankPosition: 0, correctAnswer: "Während", hint: "'Während' bedeutet gleichzeitig." },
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
        { id: 6, sentence: "Du _____ nett.", blankPosition: 1, correctAnswer: "bist", hint: "sein: du bist" },
        { id: 7, sentence: "Ihr _____ Geschwister.", blankPosition: 1, correctAnswer: "seid", hint: "sein: ihr seid" },
        { id: 8, sentence: "Ich _____ einen Hund.", blankPosition: 1, correctAnswer: "habe", hint: "haben: ich habe" },
        { id: 9, sentence: "Sie _____ eine Katze.", blankPosition: 1, correctAnswer: "hat", hint: "haben: er/sie/es hat" },
        { id: 10, sentence: "Wir _____ in der Schule.", blankPosition: 1, correctAnswer: "sind", hint: "sein: wir sind" },
        { id: 11, sentence: "Ihr _____ viele Bücher.", blankPosition: 1, correctAnswer: "habt", hint: "haben: ihr habt" },
        { id: 12, sentence: "Das Wetter _____ schön.", blankPosition: 2, correctAnswer: "ist", hint: "sein: es ist" },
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
        { id: 6, sentence: "Du _____ einen Brief.", blankPosition: 1, correctAnswer: "schreibst", hint: "schreiben: du schreibst" },
        { id: 7, sentence: "Ihr _____ im Garten.", blankPosition: 1, correctAnswer: "arbeitet", hint: "arbeiten: ihr arbeitet" },
        { id: 8, sentence: "Er _____ Klavier.", blankPosition: 1, correctAnswer: "spielt", hint: "spielen: er spielt" },
        { id: 9, sentence: "Wir _____ viel.", blankPosition: 1, correctAnswer: "tanzen", hint: "tanzen: wir tanzen" },
        { id: 10, sentence: "Ich _____ mein Zimmer.", blankPosition: 1, correctAnswer: "räume", hint: "räumen: ich räume" },
        { id: 11, sentence: "Sie _____ im Park.", blankPosition: 1, correctAnswer: "joggt", hint: "joggen: sie joggt" },
        { id: 12, sentence: "Du _____ laut.", blankPosition: 1, correctAnswer: "singst", hint: "singen: du singst" },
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
        { id: 6, sentence: "Du _____ mit dem Auto.", blankPosition: 1, correctAnswer: "fährst", hint: "fahren: du fährst (a→ä)" },
        { id: 7, sentence: "Er _____ gern Äpfel.", blankPosition: 1, correctAnswer: "isst", hint: "essen: er isst (e→i)" },
        { id: 8, sentence: "Sie _____ ein Buch.", blankPosition: 1, correctAnswer: "liest", hint: "lesen: sie liest (e→ie)" },
        { id: 9, sentence: "Du _____ sehr schnell.", blankPosition: 1, correctAnswer: "läufst", hint: "laufen: du läufst (au→äu)" },
        { id: 10, sentence: "Er _____ die Zeitung.", blankPosition: 1, correctAnswer: "liest", hint: "lesen: er liest (e→ie)" },
        { id: 11, sentence: "Sie _____ mit dem Fahrrad.", blankPosition: 1, correctAnswer: "fährt", hint: "fahren: sie fährt (a→ä)" },
        { id: 12, sentence: "Du _____ ein Eis.", blankPosition: 1, correctAnswer: "isst", hint: "essen: du isst (e→i)" },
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
        { id: 6, sentence: "Du _____ gut singen.", blankPosition: 1, correctAnswer: "kannst", hint: "können: du kannst" },
        { id: 7, sentence: "Ihr _____ leise sein.", blankPosition: 1, correctAnswer: "sollt", hint: "sollen: ihr sollt" },
        { id: 8, sentence: "Er _____ Arzt werden.", blankPosition: 1, correctAnswer: "will", hint: "wollen: er will" },
        { id: 9, sentence: "Wir _____ heute früh aufstehen.", blankPosition: 1, correctAnswer: "müssen", hint: "müssen: wir müssen" },
        { id: 10, sentence: "_____ ich das Fenster öffnen?", blankPosition: 0, correctAnswer: "Darf", hint: "dürfen: darf ich...?" },
        { id: 11, sentence: "Sie _____ sehr gut tanzen.", blankPosition: 1, correctAnswer: "kann", hint: "können: sie kann" },
        { id: 12, sentence: "Du _____ heute nicht rausgehen.", blankPosition: 1, correctAnswer: "darfst", hint: "dürfen: du darfst" },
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
        { id: 6, sentence: "Ich _____ mein Zimmer aufgeräumt.", blankPosition: 1, correctAnswer: "habe", hint: "haben: ich habe" },
        { id: 7, sentence: "Du _____ einen Brief geschrieben.", blankPosition: 1, correctAnswer: "hast", hint: "haben: du hast" },
        { id: 8, sentence: "Sie _____ Musik gehört.", blankPosition: 1, correctAnswer: "hat", hint: "haben: sie hat" },
        { id: 9, sentence: "Ihr _____ einen Film gesehen.", blankPosition: 1, correctAnswer: "habt", hint: "haben: ihr habt" },
        { id: 10, sentence: "Wir _____ viel gelacht.", blankPosition: 1, correctAnswer: "haben", hint: "haben: wir haben" },
        { id: 11, sentence: "Er _____ den Kuchen gebacken.", blankPosition: 1, correctAnswer: "hat", hint: "haben: er hat" },
        { id: 12, sentence: "Du _____ deine Hausaufgaben gemacht.", blankPosition: 1, correctAnswer: "hast", hint: "haben: du hast" },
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
        { id: 6, sentence: "Ich _____ in die Schule gegangen.", blankPosition: 1, correctAnswer: "bin", hint: "sein: ich bin (Bewegung)" },
        { id: 7, sentence: "Du _____ nach Hause gerannt.", blankPosition: 1, correctAnswer: "bist", hint: "sein: du bist (Bewegung)" },
        { id: 8, sentence: "Er _____ eingeschlafen.", blankPosition: 1, correctAnswer: "ist", hint: "sein: er ist (Zustandsänderung)" },
        { id: 9, sentence: "Wir _____ nach München geflogen.", blankPosition: 1, correctAnswer: "sind", hint: "sein: wir sind (Bewegung)" },
        { id: 10, sentence: "Sie _____ im Urlaub gewesen.", blankPosition: 1, correctAnswer: "ist", hint: "sein: sie ist (sein = Zustand)" },
        { id: 11, sentence: "Ihr _____ zu spät gekommen.", blankPosition: 1, correctAnswer: "seid", hint: "sein: ihr seid (Bewegung)" },
        { id: 12, sentence: "Die Blume _____ gewachsen.", blankPosition: 2, correctAnswer: "ist", hint: "sein: sie ist (Zustandsänderung)" },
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
        { id: 6, sentence: "Ich _____ ins Kino gegangen.", blankPosition: 1, correctAnswer: "bin", hint: "gehen → Perfekt mit 'sein' (Bewegung)" },
        { id: 7, sentence: "Du _____ viel gelernt.", blankPosition: 1, correctAnswer: "hast", hint: "lernen → Perfekt mit 'haben'" },
        { id: 8, sentence: "Er _____ spät aufgestanden.", blankPosition: 1, correctAnswer: "ist", hint: "aufstehen → Perfekt mit 'sein' (Zustandsänderung)" },
        { id: 9, sentence: "Wir _____ Musik gehört.", blankPosition: 1, correctAnswer: "haben", hint: "hören → Perfekt mit 'haben'" },
        { id: 10, sentence: "Sie _____ geschwommen.", blankPosition: 1, correctAnswer: "ist", hint: "schwimmen → Perfekt mit 'sein' (Bewegung)" },
        { id: 11, sentence: "Ich _____ den Film gesehen.", blankPosition: 1, correctAnswer: "habe", hint: "sehen → Perfekt mit 'haben'" },
        { id: 12, sentence: "Du _____ nach Berlin gefahren.", blankPosition: 1, correctAnswer: "bist", hint: "fahren → Perfekt mit 'sein' (Bewegung)" },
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
        { id: 6, sentence: "Du _____ sehr glücklich.", blankPosition: 1, correctAnswer: "warst", hint: "sein im Präteritum: du warst" },
        { id: 7, sentence: "Ich _____ Hunger.", blankPosition: 1, correctAnswer: "hatte", hint: "haben im Präteritum: ich hatte" },
        { id: 8, sentence: "Ihr _____ in Berlin.", blankPosition: 1, correctAnswer: "wart", hint: "sein im Präteritum: ihr wart" },
        { id: 9, sentence: "Er _____ einen Hund.", blankPosition: 1, correctAnswer: "hatte", hint: "haben im Präteritum: er hatte" },
        { id: 10, sentence: "Wir _____ im Urlaub.", blankPosition: 1, correctAnswer: "waren", hint: "sein im Präteritum: wir waren" },
        { id: 11, sentence: "Ihr _____ viele Freunde.", blankPosition: 1, correctAnswer: "hattet", hint: "haben im Präteritum: ihr hattet" },
        { id: 12, sentence: "Das Essen _____ lecker.", blankPosition: 2, correctAnswer: "war", hint: "sein im Präteritum: es war" },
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
        { id: 6, sentence: "Ich _____ mein Zimmer.", blankPosition: 1, correctAnswer: "räumte", hint: "räumen im Präteritum: ich räumte" },
        { id: 7, sentence: "Du _____ im Garten.", blankPosition: 1, correctAnswer: "arbeitetest", hint: "arbeiten im Präteritum: du arbeitetest" },
        { id: 8, sentence: "Er _____ einen Brief.", blankPosition: 1, correctAnswer: "schickte", hint: "schicken im Präteritum: er schickte" },
        { id: 9, sentence: "Wir _____ Musik.", blankPosition: 1, correctAnswer: "hörten", hint: "hören im Präteritum: wir hörten" },
        { id: 10, sentence: "Ihr _____ die Hausaufgaben.", blankPosition: 1, correctAnswer: "machtet", hint: "machen im Präteritum: ihr machtet" },
        { id: 11, sentence: "Sie _____ am Strand.", blankPosition: 1, correctAnswer: "badeten", hint: "baden im Präteritum: sie badeten" },
        { id: 12, sentence: "Ich _____ den Hund.", blankPosition: 1, correctAnswer: "fütterte", hint: "füttern im Präteritum: ich fütterte" },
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
        { id: 6, sentence: "Ich _____ nach Hause.", blankPosition: 1, correctAnswer: "ging", hint: "gehen im Präteritum: ich ging" },
        { id: 7, sentence: "Du _____ laut.", blankPosition: 1, correctAnswer: "sangst", hint: "singen im Präteritum: du sangst" },
        { id: 8, sentence: "Er _____ in den See.", blankPosition: 1, correctAnswer: "sprang", hint: "springen im Präteritum: er sprang" },
        { id: 9, sentence: "Wir _____ einen Film.", blankPosition: 1, correctAnswer: "sahen", hint: "sehen im Präteritum: wir sahen" },
        { id: 10, sentence: "Ihr _____ Englisch.", blankPosition: 1, correctAnswer: "spracht", hint: "sprechen im Präteritum: ihr spracht" },
        { id: 11, sentence: "Sie _____ im Chor.", blankPosition: 1, correctAnswer: "sangen", hint: "singen im Präteritum: sie sangen" },
        { id: 12, sentence: "Ich _____ den Kuchen.", blankPosition: 1, correctAnswer: "aß", hint: "essen im Präteritum: ich aß" },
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
        { id: 6, sentence: "Ich _____ einen Kuchen backen.", blankPosition: 1, correctAnswer: "werde", hint: "werden: ich werde" },
        { id: 7, sentence: "Du _____ ein Buch lesen.", blankPosition: 1, correctAnswer: "wirst", hint: "werden: du wirst" },
        { id: 8, sentence: "Er _____ Arzt werden.", blankPosition: 1, correctAnswer: "wird", hint: "werden: er wird" },
        { id: 9, sentence: "Ihr _____ im Garten spielen.", blankPosition: 1, correctAnswer: "werdet", hint: "werden: ihr werdet" },
        { id: 10, sentence: "Wir _____ ein Picknick machen.", blankPosition: 1, correctAnswer: "werden", hint: "werden: wir werden" },
        { id: 11, sentence: "Sie _____ nach Italien fliegen.", blankPosition: 1, correctAnswer: "wird", hint: "werden: sie wird" },
        { id: 12, sentence: "Du _____ viel Spaß haben.", blankPosition: 1, correctAnswer: "wirst", hint: "werden: du wirst" },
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
        { id: 6, sentence: "Er _____ früher oft Fußball. (Präteritum)", blankPosition: 1, correctAnswer: "spielte", hint: "spielen im Präteritum: er spielte" },
        { id: 7, sentence: "Du _____ morgen zur Schule gehen. (Futur I)", blankPosition: 1, correctAnswer: "wirst", hint: "Futur I: du wirst + Infinitiv" },
        { id: 8, sentence: "Sie _____ gerade ein Buch. (Präsens)", blankPosition: 1, correctAnswer: "liest", hint: "lesen im Präsens: sie liest" },
        { id: 9, sentence: "Wir _____ gestern ins Kino gegangen. (Perfekt)", blankPosition: 1, correctAnswer: "sind", hint: "gehen → Perfekt mit 'sein'" },
        { id: 10, sentence: "Ich _____ früher viel gelesen. (Präteritum)", blankPosition: 1, correctAnswer: "las", hint: "lesen im Präteritum: ich las" },
        { id: 11, sentence: "Er _____ jetzt seine Hausaufgaben. (Präsens)", blankPosition: 1, correctAnswer: "macht", hint: "machen im Präsens: er macht" },
        { id: 12, sentence: "Ihr _____ nächsten Sommer nach Italien fahren. (Futur I)", blankPosition: 1, correctAnswer: "werdet", hint: "Futur I: ihr werdet + Infinitiv" },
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
