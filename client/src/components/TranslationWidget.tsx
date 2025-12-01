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
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockTranslations: Record<string, string> = {
          "hund": "dog", "katze": "cat", "haus": "house", "schule": "school",
          "buch": "book", "tisch": "table", "stuhl": "chair", "apfel": "apple",
          "dog": "Hund", "cat": "Katze", "house": "Haus", "school": "Schule",
          "book": "Buch", "table": "Tisch", "chair": "Stuhl", "apple": "Apfel",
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
        await new Promise(resolve => setTimeout(resolve, 700));
        const mockExplanations: Record<string, { translation: string; explanation: string }> = {
          "hund": { translation: "dog", explanation: "A dog is a four-legged animal that barks. In German, 'der Hund' is masculine." },
          "schule": { translation: "school", explanation: "A school is a place where children go to learn. In German, 'die Schule' is feminine." },
          "buch": { translation: "book", explanation: "A book contains text and pictures. In German, 'das Buch' is neuter. Plural: 'die Bücher'." },
          "auf": { translation: "on / upon", explanation: "'Auf' means 'on top of'. Example: 'Das Buch liegt auf dem Tisch' (The book is on the table)." },
          "der": { translation: "the (masculine)", explanation: "The definite article for masculine nouns. Examples: der Hund, der Tisch, der Apfel." },
        };
        const key = inputText.toLowerCase();
        if (mockExplanations[key]) {
          setTranslatedText(mockExplanations[key].translation);
          setExplanation(mockExplanations[key].explanation);
        } else {
          setTranslatedText(`[EN] ${inputText}`);
          setExplanation(`Try: Hund, Schule, Buch, auf, der`);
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

  // Floating collapsed button (for exercise pages)
  if (variant === "floating" && !isExpanded) {
    return (
      <Button
        onClick={() => setIsExpanded(true)}
        className="fixed top-20 right-4 z-50 h-10 gap-2 shadow-md"
        size="sm"
        data-testid="button-translation-expand"
      >
        <BookOpen className="h-4 w-4" />
        <span>Wörterbuch</span>
      </Button>
    );
  }

  // Floating expanded card (for exercise pages)
  if (variant === "floating" && isExpanded) {
    return (
      <Card className="fixed top-20 right-4 z-50 w-72 shadow-lg" data-testid="card-translation-widget">
        <CardHeader className="py-3 px-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <CardTitle className="text-sm">Wörterbuch</CardTitle>
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsExpanded(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-4 pt-0 space-y-3">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "translate" | "explain")}>
            <TabsList className="grid w-full grid-cols-2 h-8">
              <TabsTrigger value="translate" className="text-xs" data-testid="tab-translate">Übersetzen</TabsTrigger>
              <TabsTrigger value="explain" className="text-xs" data-testid="tab-explain">Erkläre mir</TabsTrigger>
            </TabsList>

            <TabsContent value="translate" className="space-y-3 mt-3">
              <div className="flex items-center justify-center gap-1 text-xs">
                <span className="w-14 text-center">{direction === "de-en" ? "DE" : "EN"}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={toggleDirection}>
                  <ArrowRightLeft className="h-3 w-3" />
                </Button>
                <span className="w-14 text-center">{direction === "de-en" ? "EN" : "DE"}</span>
              </div>
              <div className="relative">
                <Input
                  placeholder={direction === "de-en" ? "Deutsch..." : "English..."}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTranslate()}
                  className="pr-7 h-9 text-sm"
                  data-testid="input-translation-text"
                />
                {inputText && (
                  <Button variant="ghost" size="icon" className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6" onClick={clearAll}>
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
              <Button onClick={handleTranslate} className="w-full h-8 text-sm" disabled={!inputText.trim() || isLoading} data-testid="button-translate">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Übersetzen"}
              </Button>
              {translatedText && (
                <div className="p-3 bg-muted rounded-md" data-testid="text-translation-result">
                  <p className="text-xs text-muted-foreground">Übersetzung</p>
                  <p className="text-base font-medium">{translatedText}</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="explain" className="space-y-3 mt-3">
              <div className="relative">
                <Input
                  placeholder="Deutsches Wort..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleExplain()}
                  className="pr-7 h-9 text-sm"
                  data-testid="input-explain-text"
                />
                {inputText && (
                  <Button variant="ghost" size="icon" className="absolute right-0.5 top-1/2 -translate-y-1/2 h-6 w-6" onClick={clearAll}>
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
              <Button onClick={handleExplain} className="w-full h-8 text-sm" disabled={!inputText.trim() || isLoading} data-testid="button-explain">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Erkläre mir"}
              </Button>
              {translatedText && (
                <div className="space-y-2">
                  <div className="p-2 bg-primary/10 rounded-md" data-testid="text-explain-translation">
                    <p className="text-xs text-muted-foreground">Übersetzung</p>
                    <p className="text-base font-medium">{translatedText}</p>
                  </div>
                  {explanation && (
                    <div className="p-2 bg-muted rounded-md" data-testid="text-explain-explanation">
                      <p className="text-xs text-muted-foreground">Erklärung</p>
                      <p className="text-xs leading-relaxed">{explanation}</p>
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

  // Inline variant (for home page - embedded in layout)
  return (
    <div className="w-full" data-testid="widget-translation-inline">
      {!isExpanded ? (
        <Button
          onClick={() => setIsExpanded(true)}
          variant="outline"
          className="w-full h-12 gap-2"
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
                        className="pr-8"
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
                      className="pr-8"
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
