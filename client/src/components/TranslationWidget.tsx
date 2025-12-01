import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Languages, ArrowRightLeft, X, ChevronDown, ChevronUp, Loader2, Lightbulb, BookOpen } from "lucide-react";

interface TranslationWidgetProps {
  onTranslate?: (text: string, direction: "de-en" | "en-de") => Promise<string>;
  onExplain?: (text: string) => Promise<{ translation: string; explanation: string }>;
  variant?: "floating" | "inline";
}

const mockTranslations: Record<string, string> = {
  "hund": "dog", "katze": "cat", "haus": "house", "schule": "school",
  "buch": "book", "tisch": "table", "stuhl": "chair", "apfel": "apple",
  "pferd": "horse", "vogel": "bird", "maus": "mouse", "elefant": "elephant",
  "ball": "ball", "lampe": "lamp", "sofa": "sofa", "bett": "bed",
  "schuhe": "shoes", "bild": "picture", "tasse": "cup",
  "bleistift": "pencil", "radiergummi": "eraser", "heft": "notebook",
  "schere": "scissors", "tasche": "bag",
  "wiese": "meadow", "baum": "tree",
  "galoppieren": "to gallop", "bellen": "to bark", "schlafen": "to sleep",
  "sitzen": "to sit", "liegen": "to lie", "stehen": "to stand",
  "hängen": "to hang", "sehen": "to see", "brauchen": "to need",
  "sein": "to be", "haben": "to have",
  "bin": "am (I am)", "bist": "are (you are)", "ist": "is",
  "sind": "are (we/they are)", "hast": "have (you have)", "hat": "has",
  "war": "was", "waren": "were", "hatte": "had", "hatten": "had (plural)",
  "hattest": "had (you had)",
  "müde": "tired", "glücklich": "happy", "krank": "sick", "groß": "big", "klein": "small",
  "laut": "loud", "blau": "blue", "schwer": "heavy", "interessant": "interesting",
  "auf": "on", "unter": "under", "neben": "next to", "über": "above/over",
  "in": "in", "an": "at/on", "vor": "before/in front of", "hinter": "behind",
  "zwischen": "between", "mit": "with", "ohne": "without", "für": "for",
  "der": "the (masculine)", "die": "the (feminine)", "das": "the (neuter)",
  "den": "the (accusative masculine)", "dem": "the (dative)",
  "ich": "I", "du": "you", "er": "he", "sie": "she/they", "es": "it",
  "wir": "we", "ihr": "you (plural)", "kinder": "children",
  "freund": "friend", "freundin": "girlfriend/friend (f)", "hunger": "hunger", "zeit": "time", "spaß": "fun",
  "gestern": "yesterday", "heute": "today", "morgen": "tomorrow",
  "schwester": "sister", "bruder": "brother", "mutter": "mother", "vater": "father",
  "oma": "grandma", "opa": "grandpa", "tante": "aunt", "onkel": "uncle",
  "familie": "family", "eltern": "parents", "kind": "child", "baby": "baby",
  "sister": "Schwester", "brother": "Bruder", "mother": "Mutter", "father": "Vater",
  "grandma": "Oma", "grandpa": "Opa", "aunt": "Tante", "uncle": "Onkel",
  "family": "Familie", "parents": "Eltern", "child": "Kind",
  "dog": "Hund", "cat": "Katze", "house": "Haus", "school": "Schule",
  "book": "Buch", "table": "Tisch", "chair": "Stuhl", "apple": "Apfel",
  "horse": "Pferd", "bird": "Vogel", "mouse": "Maus", "elephant": "Elefant",
  "pencil": "Bleistift", "eraser": "Radiergummi", "notebook": "Heft",
  "scissors": "Schere", "bag": "Tasche", "tired": "müde", "happy": "glücklich",
};

const mockExplanations: Record<string, { translation: string; explanation: string }> = {
  "hund": { translation: "dog", explanation: "A dog is a four-legged animal that barks. In German, 'der Hund' is masculine. Example: Der Hund bellt laut. (The dog barks loudly.)" },
  "katze": { translation: "cat", explanation: "A cat is a small furry pet that meows. In German, 'die Katze' is feminine. Example: Die Katze schläft. (The cat sleeps.)" },
  "pferd": { translation: "horse", explanation: "A horse is a large animal you can ride. In German, 'das Pferd' is neuter. Example: Das Pferd galoppiert. (The horse gallops.)" },
  "vogel": { translation: "bird", explanation: "A bird is an animal with wings that can fly. In German, 'der Vogel' is masculine. Example: Der Vogel singt. (The bird sings.)" },
  "maus": { translation: "mouse", explanation: "A mouse is a small rodent. In German, 'die Maus' is feminine. Example: Die Maus ist klein. (The mouse is small.)" },
  "elefant": { translation: "elephant", explanation: "An elephant is a very large animal with a trunk. In German, 'der Elefant' is masculine. Example: Der Elefant ist groß. (The elephant is big.)" },
  "schule": { translation: "school", explanation: "A school is a place where children go to learn. In German, 'die Schule' is feminine. Example: Ich gehe in die Schule. (I go to school.)" },
  "buch": { translation: "book", explanation: "A book contains text and pictures. In German, 'das Buch' is neuter. Plural: 'die Bücher'. Example: Das Buch ist interessant. (The book is interesting.)" },
  "tisch": { translation: "table", explanation: "A table is a piece of furniture with a flat top. In German, 'der Tisch' is masculine. Example: Der Ball liegt auf dem Tisch. (The ball is on the table.)" },
  "stuhl": { translation: "chair", explanation: "A chair is a seat for one person. In German, 'der Stuhl' is masculine. Example: Die Katze sitzt auf dem Stuhl. (The cat sits on the chair.)" },
  "bleistift": { translation: "pencil", explanation: "A pencil is a writing tool. In German, 'der Bleistift' is masculine. Example: Der Bleistift liegt auf dem Tisch. (The pencil is on the table.)" },
  "heft": { translation: "notebook", explanation: "A notebook is for writing in school. In German, 'das Heft' is neuter. Example: Das Heft ist blau. (The notebook is blue.)" },
  "tasche": { translation: "bag", explanation: "A bag is for carrying things. In German, 'die Tasche' is feminine. Example: Die Tasche ist schwer. (The bag is heavy.)" },
  "galoppieren": { translation: "to gallop", explanation: "Galoppieren means to gallop - a fast way horses run. Conjugation: ich galoppiere, du galoppierst, er/sie/es galoppiert. Example: Das Pferd galoppiert über die Wiese." },
  "bellen": { translation: "to bark", explanation: "Bellen means to bark - the sound a dog makes. Conjugation: ich belle, du bellst, er/sie/es bellt. Example: Der Hund bellt laut." },
  "schlafen": { translation: "to sleep", explanation: "Schlafen means to sleep. Conjugation: ich schlafe, du schläfst, er/sie/es schläft. Example: Die Katze schläft auf dem Sofa." },
  "sitzen": { translation: "to sit", explanation: "Sitzen means to sit. Conjugation: ich sitze, du sitzt, er/sie/es sitzt. Example: Die Katze sitzt auf dem Stuhl." },
  "liegen": { translation: "to lie", explanation: "Liegen means to lie down. Conjugation: ich liege, du liegst, er/sie/es liegt. Example: Der Ball liegt unter dem Tisch." },
  "stehen": { translation: "to stand", explanation: "Stehen means to stand. Conjugation: ich stehe, du stehst, er/sie/es steht. Example: Das Buch steht neben der Lampe." },
  "sein": { translation: "to be", explanation: "Sein is an irregular verb meaning 'to be'. Präsens: ich bin, du bist, er ist, wir sind, ihr seid, sie sind. Präteritum: ich war, du warst, er war." },
  "haben": { translation: "to have", explanation: "Haben is an irregular verb meaning 'to have'. Präsens: ich habe, du hast, er hat, wir haben. Präteritum: ich hatte, du hattest, er hatte." },
  "auf": { translation: "on / upon", explanation: "'Auf' means 'on top of'. It's a Wechselpräposition - uses Dativ for location, Akkusativ for movement. Example: Das Buch liegt auf dem Tisch. (The book is on the table.)" },
  "unter": { translation: "under / below", explanation: "'Unter' means 'under' or 'below'. It's a Wechselpräposition. Example: Der Ball liegt unter dem Tisch. (The ball is under the table.)" },
  "neben": { translation: "next to / beside", explanation: "'Neben' means 'next to' or 'beside'. It's a Wechselpräposition. Example: Das Buch steht neben der Lampe. (The book stands next to the lamp.)" },
  "über": { translation: "over / above", explanation: "'Über' means 'over' or 'above'. It's a Wechselpräposition. Example: Das Bild hängt über dem Sofa. (The picture hangs above the sofa.)" },
  "der": { translation: "the (masculine)", explanation: "The definite article for masculine nouns. Changes in different cases: der (Nominativ), den (Akkusativ), dem (Dativ), des (Genitiv). Examples: der Hund, der Tisch, der Apfel." },
  "die": { translation: "the (feminine)", explanation: "The definite article for feminine nouns. Also used for all plural nouns. Examples: die Katze, die Schule, die Maus. Plural: die Hunde, die Bücher." },
  "das": { translation: "the (neuter)", explanation: "The definite article for neuter nouns. Examples: das Buch, das Pferd, das Heft. Remember: Neuter nouns often end in -chen or -lein." },
  "müde": { translation: "tired", explanation: "Müde is an adjective meaning 'tired'. Example: Ich bin müde. (I am tired.) Die Kinder waren müde. (The children were tired.)" },
  "glücklich": { translation: "happy", explanation: "Glücklich is an adjective meaning 'happy'. Example: Sie sind glücklich. (They are happy.)" },
  "schwester": { translation: "sister", explanation: "Schwester is a feminine noun meaning 'sister'. Article: die Schwester. Plural: die Schwestern. Example: Meine Schwester ist zehn Jahre alt. (My sister is ten years old.)" },
  "bruder": { translation: "brother", explanation: "Bruder is a masculine noun meaning 'brother'. Article: der Bruder. Plural: die Brüder. Example: Mein Bruder spielt Fußball. (My brother plays soccer.)" },
  "mutter": { translation: "mother", explanation: "Mutter is a feminine noun meaning 'mother'. Article: die Mutter. Plural: die Mütter. Example: Meine Mutter kocht das Essen. (My mother cooks the food.)" },
  "vater": { translation: "father", explanation: "Vater is a masculine noun meaning 'father'. Article: der Vater. Plural: die Väter. Example: Mein Vater arbeitet im Büro. (My father works in the office.)" },
  "oma": { translation: "grandma", explanation: "Oma is a feminine noun meaning 'grandma/grandmother'. Article: die Oma. Plural: die Omas. Example: Meine Oma backt leckere Kuchen. (My grandma bakes delicious cakes.)" },
  "opa": { translation: "grandpa", explanation: "Opa is a masculine noun meaning 'grandpa/grandfather'. Article: der Opa. Plural: die Opas. Example: Mein Opa erzählt Geschichten. (My grandpa tells stories.)" },
  "familie": { translation: "family", explanation: "Familie is a feminine noun meaning 'family'. Article: die Familie. Plural: die Familien. Example: Meine Familie ist groß. (My family is big.)" },
  "eltern": { translation: "parents", explanation: "Eltern is a plural noun meaning 'parents'. Article: die Eltern. It is always plural! Example: Meine Eltern sind nett. (My parents are nice.)" },
  "kind": { translation: "child", explanation: "Kind is a neuter noun meaning 'child'. Article: das Kind. Plural: die Kinder. Example: Das Kind spielt im Garten. (The child plays in the garden.)" },
  "tante": { translation: "aunt", explanation: "Tante is a feminine noun meaning 'aunt'. Article: die Tante. Plural: die Tanten. Example: Meine Tante wohnt in Berlin. (My aunt lives in Berlin.)" },
  "onkel": { translation: "uncle", explanation: "Onkel is a masculine noun meaning 'uncle'. Article: der Onkel. Plural: die Onkel. Example: Mein Onkel hat ein Auto. (My uncle has a car.)" },
};

export default function TranslationWidget({ onTranslate, onExplain, variant = "floating" }: TranslationWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [direction, setDirection] = useState<"de-en" | "en-de">("de-en");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"translate" | "explain">("translate");

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setExplanation("");
    try {
      if (onTranslate) {
        const result = await onTranslate(inputText, direction);
        setTranslatedText(result);
      } else {
        await new Promise(resolve => setTimeout(resolve, 300));
        const key = inputText.toLowerCase().trim();
        setTranslatedText(mockTranslations[key] || `[${direction === "de-en" ? "EN" : "DE"}] ${inputText}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    try {
      if (onExplain) {
        const result = await onExplain(inputText);
        setTranslatedText(result.translation);
        setExplanation(result.explanation);
      } else {
        await new Promise(resolve => setTimeout(resolve, 400));
        const key = inputText.toLowerCase().trim();
        if (mockExplanations[key]) {
          setTranslatedText(mockExplanations[key].translation);
          setExplanation(mockExplanations[key].explanation);
        } else if (mockTranslations[key]) {
          setTranslatedText(mockTranslations[key]);
          setExplanation(`Translation found. Try words like: Hund, Katze, Pferd, galoppieren, sein, haben, auf, unter, der, die, das for detailed explanations.`);
        } else {
          setTranslatedText(`[EN] ${inputText}`);
          setExplanation(`Word not in dictionary. Try: Hund, Katze, Pferd, galoppieren, schlafen, auf, unter, neben, der, die, das`);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDirection = () => {
    setDirection(prev => prev === "de-en" ? "en-de" : "de-en");
    setInputText("");
    setTranslatedText("");
    setExplanation("");
  };

  const clearAll = () => {
    setInputText("");
    setTranslatedText("");
    setExplanation("");
  };

  // Inline variant (for home page and exercise pages - embedded in layout)
  return (
    <div className="w-full" data-testid="widget-translation-inline">
      {!isExpanded ? (
        <Button
          onClick={() => setIsExpanded(true)}
          variant="outline"
          className="w-full h-12 gap-2 bg-gray-400/20 dark:bg-gray-600/50 border-gray-300 dark:border-gray-500 text-foreground"
          data-testid="button-translation-expand-inline"
        >
          <BookOpen className="h-5 w-5" />
          <span>Wörterbuch öffnen</span>
          <ChevronDown className="h-4 w-4 ml-auto" />
        </Button>
      ) : (
        <Card data-testid="card-translation-widget-inline">
          <CardHeader className="py-3 px-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Wörterbuch</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsExpanded(false)} className="gap-1">
                Schließen
                <ChevronUp className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "translate" | "explain")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="translate" data-testid="tab-translate-inline">
                  <Languages className="w-4 h-4 mr-2" />
                  Übersetzen
                </TabsTrigger>
                <TabsTrigger value="explain" data-testid="tab-explain-inline">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Erkläre mir
                </TabsTrigger>
              </TabsList>

              <TabsContent value="translate" className="mt-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center justify-center gap-2 sm:flex-col sm:gap-1">
                    <span className="text-sm font-medium">{direction === "de-en" ? "Deutsch" : "English"}</span>
                    <Button variant="ghost" size="icon" onClick={toggleDirection} className="h-8 w-8">
                      <ArrowRightLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium">{direction === "de-en" ? "English" : "Deutsch"}</span>
                  </div>
                  <div className="flex-1 flex gap-2">
                    <div className="relative flex-1">
                      <Input
                        placeholder={direction === "de-en" ? "Deutsches Wort..." : "English word..."}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleTranslate()}
                        className="pr-8 bg-gray-100 dark:bg-gray-800"
                        data-testid="input-translation-text-inline"
                      />
                      {inputText && (
                        <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6" onClick={clearAll}>
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <Button onClick={handleTranslate} disabled={!inputText.trim() || isLoading} data-testid="button-translate-inline">
                      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Übersetzen"}
                    </Button>
                  </div>
                </div>
                {translatedText && (
                  <div className="mt-4 p-4 bg-muted rounded-lg" data-testid="text-translation-result-inline">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Übersetzung</p>
                    <p className="text-xl font-semibold mt-1">{translatedText}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="explain" className="mt-4">
                <p className="text-sm text-muted-foreground mb-3">
                  Gib ein deutsches Wort ein und ich erkläre es dir auf Englisch.
                </p>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Input
                      placeholder="Deutsches Wort eingeben..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleExplain()}
                      className="pr-8 bg-gray-100 dark:bg-gray-800"
                      data-testid="input-explain-text-inline"
                    />
                    {inputText && (
                      <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6" onClick={clearAll}>
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <Button onClick={handleExplain} disabled={!inputText.trim() || isLoading} data-testid="button-explain-inline">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Erkläre mir"}
                  </Button>
                </div>
                {translatedText && (
                  <div className="mt-4 grid sm:grid-cols-2 gap-3">
                    <div className="p-4 bg-primary/10 rounded-lg" data-testid="text-explain-translation-inline">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Übersetzung</p>
                      <p className="text-xl font-semibold mt-1">{translatedText}</p>
                    </div>
                    {explanation && (
                      <div className="p-4 bg-muted rounded-lg" data-testid="text-explain-explanation-inline">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Erklärung</p>
                        <p className="text-sm leading-relaxed mt-1">{explanation}</p>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
