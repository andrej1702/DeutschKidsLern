import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Languages, ArrowRightLeft, X, ChevronDown, ChevronUp, Loader2, Lightbulb, BookOpen } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface TranslationWidgetProps {
  variant?: "floating" | "inline";
}

type TargetLanguage = "en" | "tl" | "tr";

const targetLanguages: { code: TargetLanguage; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "tl", label: "Tagalog", flag: "🇵🇭" },
  { code: "tr", label: "Türkçe", flag: "🇹🇷" },
];

export default function TranslationWidget({ variant = "floating" }: TranslationWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [direction, setDirection] = useState<"de-en" | "en-de">("de-en");
  const [targetLang, setTargetLang] = useState<TargetLanguage>("en");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"translate" | "explain">("translate");
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setExplanation("");
    setError("");
    try {
      const response = await apiRequest("POST", "/api/translate", {
        text: inputText,
        direction,
        targetLang
      });
      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        setTranslatedText(data.translation);
      }
    } catch (err) {
      setError("Übersetzung fehlgeschlagen. Bitte versuche es erneut.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError("");
    try {
      const response = await apiRequest("POST", "/api/explain", {
        text: inputText
      });
      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        setTranslatedText(data.translation);
        setExplanation(data.explanation);
      }
    } catch (err) {
      setError("Erklärung fehlgeschlagen. Bitte versuche es erneut.");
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
    setError("");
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
                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-2">Zielsprache:</p>
                  <div className="flex gap-2 flex-wrap">
                    {targetLanguages.map((lang) => (
                      <Button
                        key={lang.code}
                        variant={targetLang === lang.code ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setTargetLang(lang.code);
                          setTranslatedText("");
                        }}
                        className="gap-1.5"
                        data-testid={`button-lang-${lang.code}`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 flex gap-2">
                    <div className="relative flex-1">
                      <Input
                        placeholder="Deutsches Wort eingeben..."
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
                {error && (
                  <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-lg" data-testid="text-translation-error-inline">
                    <p className="text-sm">{error}</p>
                  </div>
                )}
                {translatedText && !error && (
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
                {error && (
                  <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-lg" data-testid="text-explain-error-inline">
                    <p className="text-sm">{error}</p>
                  </div>
                )}
                {translatedText && !error && (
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
