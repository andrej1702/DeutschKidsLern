import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Languages, ArrowRightLeft, X, ChevronUp, Loader2, Lightbulb, BookOpen } from "lucide-react";

interface TranslationWidgetProps {
  onTranslate?: (text: string, direction: "de-en" | "en-de") => Promise<string>;
  onExplain?: (text: string) => Promise<{ translation: string; explanation: string }>;
}

export default function TranslationWidget({ onTranslate, onExplain }: TranslationWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(true);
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
        // todo: remove mock functionality
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockTranslations: Record<string, string> = {
          "hund": "dog",
          "katze": "cat",
          "haus": "house",
          "schule": "school",
          "buch": "book",
          "tisch": "table",
          "stuhl": "chair",
          "apfel": "apple",
          "dog": "Hund",
          "cat": "Katze",
          "house": "Haus",
          "school": "Schule",
          "book": "Buch",
          "table": "Tisch",
          "chair": "Stuhl",
          "apple": "Apfel",
        };
        const key = inputText.toLowerCase();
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
        // todo: remove mock functionality
        await new Promise(resolve => setTimeout(resolve, 700));
        const mockExplanations: Record<string, { translation: string; explanation: string }> = {
          "hund": { 
            translation: "dog", 
            explanation: "A dog is a four-legged animal that barks. Dogs are often kept as pets and are known as 'man's best friend'. In German, 'der Hund' is masculine." 
          },
          "schule": { 
            translation: "school", 
            explanation: "A school is a place where children go to learn. In German, 'die Schule' is feminine. You go 'in die Schule' (to school) or 'zur Schule' (to the school)." 
          },
          "buch": { 
            translation: "book", 
            explanation: "A book is an object with pages that contains text and/or pictures. In German, 'das Buch' is neuter. The plural is 'die Bücher' (books)." 
          },
          "auf": { 
            translation: "on / upon", 
            explanation: "A preposition meaning 'on top of' something. For example: 'Das Buch liegt auf dem Tisch' (The book is on the table). It can also mean 'to' when going somewhere: 'Ich gehe auf den Markt' (I'm going to the market)." 
          },
          "der": { 
            translation: "the (masculine)", 
            explanation: "The definite article for masculine nouns in German. Examples: der Hund (the dog), der Tisch (the table), der Apfel (the apple). In accusative case, 'der' becomes 'den'." 
          },
        };
        const key = inputText.toLowerCase();
        if (mockExplanations[key]) {
          setTranslatedText(mockExplanations[key].translation);
          setExplanation(mockExplanations[key].explanation);
        } else {
          setTranslatedText(`[EN] ${inputText}`);
          setExplanation(`This is a German word. Try words like: Hund, Schule, Buch, auf, der for example explanations.`);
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

  if (!isExpanded) {
    return (
      <Button
        onClick={() => setIsExpanded(true)}
        className="fixed top-20 right-4 z-50 h-14 gap-2 shadow-lg rounded-full px-5"
        data-testid="button-translation-expand"
      >
        <Languages className="h-5 w-5" />
        <span className="hidden sm:inline">Wörterbuch</span>
      </Button>
    );
  }

  return (
    <Card className="fixed top-20 right-4 z-50 w-80 sm:w-96 shadow-xl border-2" data-testid="card-translation-widget">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-primary" />
            </div>
            <CardTitle className="text-base">Wörterbuch</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(false)}
            data-testid="button-translation-collapse"
          >
            <ChevronUp className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "translate" | "explain")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="translate" data-testid="tab-translate">
              <Languages className="w-4 h-4 mr-2" />
              Übersetzen
            </TabsTrigger>
            <TabsTrigger value="explain" data-testid="tab-explain">
              <Lightbulb className="w-4 h-4 mr-2" />
              Erkläre mir
            </TabsTrigger>
          </TabsList>

          <TabsContent value="translate" className="space-y-4 mt-4">
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm font-medium w-20 text-center">
                {direction === "de-en" ? "Deutsch" : "English"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDirection}
                data-testid="button-translation-switch"
              >
                <ArrowRightLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium w-20 text-center">
                {direction === "de-en" ? "English" : "Deutsch"}
              </span>
            </div>

            <div className="relative">
              <Input
                placeholder={direction === "de-en" ? "Deutsches Wort..." : "English word..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTranslate()}
                className="pr-8 h-11"
                data-testid="input-translation-text"
              />
              {inputText && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={clearAll}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            <Button 
              onClick={handleTranslate} 
              className="w-full" 
              disabled={!inputText.trim() || isLoading}
              data-testid="button-translate"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Übersetze...
                </>
              ) : (
                "Übersetzen"
              )}
            </Button>

            {translatedText && (
              <div className="p-4 bg-muted rounded-lg" data-testid="text-translation-result">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Übersetzung</p>
                <p className="text-xl font-semibold">{translatedText}</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="explain" className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">
              Gib ein deutsches Wort ein und ich erkläre es dir auf Englisch.
            </p>

            <div className="relative">
              <Input
                placeholder="Deutsches Wort eingeben..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleExplain()}
                className="pr-8 h-11"
                data-testid="input-explain-text"
              />
              {inputText && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                  onClick={clearAll}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            <Button 
              onClick={handleExplain} 
              className="w-full" 
              disabled={!inputText.trim() || isLoading}
              data-testid="button-explain"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Lade Erklärung...
                </>
              ) : (
                <>
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Erkläre mir
                </>
              )}
            </Button>

            {translatedText && (
              <div className="space-y-3">
                <div className="p-4 bg-primary/10 rounded-lg" data-testid="text-explain-translation">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Übersetzung</p>
                  <p className="text-xl font-semibold">{translatedText}</p>
                </div>
                
                {explanation && (
                  <div className="p-4 bg-muted rounded-lg" data-testid="text-explain-explanation">
                    <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">Erklärung (auf Englisch)</p>
                    <p className="text-sm leading-relaxed">{explanation}</p>
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
