import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Languages, ArrowRightLeft, X, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

interface TranslationWidgetProps {
  onTranslate?: (text: string, direction: "de-en" | "en-de") => Promise<string>;
}

export default function TranslationWidget({ onTranslate }: TranslationWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [direction, setDirection] = useState<"de-en" | "en-de">("de-en");
  const [isLoading, setIsLoading] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    try {
      if (onTranslate) {
        const result = await onTranslate(inputText, direction);
        setTranslatedText(result);
      } else {
        // todo: remove mock functionality
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockTranslations: Record<string, string> = {
          "Hund": "dog",
          "Katze": "cat",
          "Haus": "house",
          "dog": "Hund",
          "cat": "Katze",
          "house": "Haus",
        };
        setTranslatedText(mockTranslations[inputText] || `[${direction === "de-en" ? "EN" : "DE"}] ${inputText}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDirection = () => {
    setDirection(prev => prev === "de-en" ? "en-de" : "de-en");
    setInputText("");
    setTranslatedText("");
  };

  const clearAll = () => {
    setInputText("");
    setTranslatedText("");
  };

  if (!isExpanded) {
    return (
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsExpanded(true)}
        className="fixed top-4 right-4 z-50 h-12 w-12 rounded-full shadow-lg"
        data-testid="button-translation-expand"
      >
        <Languages className="h-5 w-5" />
      </Button>
    );
  }

  return (
    <Card className="fixed top-4 right-4 z-50 w-80 shadow-lg" data-testid="card-translation-widget">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Übersetzer</CardTitle>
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
        <div className="flex items-center justify-center gap-2">
          <span className="text-sm font-medium w-16 text-center">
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
          <span className="text-sm font-medium w-16 text-center">
            {direction === "de-en" ? "English" : "Deutsch"}
          </span>
        </div>

        <div className="relative">
          <Input
            placeholder={direction === "de-en" ? "Deutsches Wort eingeben..." : "Enter English word..."}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleTranslate()}
            className="pr-8"
            data-testid="input-translation-text"
          />
          {inputText && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6"
              onClick={clearAll}
            >
              <X className="h-3 w-3" />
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
          <div className="p-3 bg-muted rounded-lg" data-testid="text-translation-result">
            <p className="text-sm text-muted-foreground mb-1">Übersetzung:</p>
            <p className="text-lg font-medium">{translatedText}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
