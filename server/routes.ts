import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const OPENROUTER_API_KEY = process.env.Openrouter_Mistral_API_Key;

async function callOpenRouter(messages: { role: string; content: string }[], systemPrompt: string) {
  if (!OPENROUTER_API_KEY) {
    throw new Error("OpenRouter API key not configured");
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://kidsgogerman.replit.app",
      "X-Title": "KidsGoGerman"
    },
    body: JSON.stringify({
      model: "mistralai/mixtral-8x7b-instruct",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
      max_tokens: 500,
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenRouter API error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || "";
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Translation endpoint
  app.post("/api/translate", async (req, res) => {
    try {
      const { text, direction, targetLang = "en" } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const languageNames: Record<string, string> = {
        en: "English",
        tl: "Tagalog (Filipino)",
        tr: "Turkish"
      };

      const targetLanguage = languageNames[targetLang] || "English";

      const systemPrompt = `You are a German-${targetLanguage} translator for children learning German. Translate the German word or phrase to ${targetLanguage}. Reply with ONLY the translation, nothing else. Do not add any explanations or extra text.`;

      const translation = await callOpenRouter(
        [{ role: "user", content: text }],
        systemPrompt
      );

      res.json({ translation: translation.trim() });
    } catch (error) {
      console.error("Translation error:", error);
      res.status(500).json({ error: "Translation failed" });
    }
  });

  // Explanation endpoint
  app.post("/api/explain", async (req, res) => {
    try {
      const { text } = req.body;
      
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const systemPrompt = `You are a friendly German teacher for children aged 6-12 learning German. 
When given a German word, provide:
1. The English translation
2. A simple, child-friendly explanation in English including:
   - The article (der/die/das) if it's a noun
   - A simple example sentence in German with English translation
   - Any helpful tips for remembering the word

Keep your explanation short (2-3 sentences max) and easy for children to understand.
Format your response as JSON: {"translation": "...", "explanation": "..."}`;

      const response = await callOpenRouter(
        [{ role: "user", content: text }],
        systemPrompt
      );

      try {
        const parsed = JSON.parse(response);
        res.json(parsed);
      } catch {
        // If JSON parsing fails, return as plain text
        res.json({ 
          translation: text, 
          explanation: response 
        });
      }
    } catch (error) {
      console.error("Explanation error:", error);
      res.status(500).json({ error: "Explanation failed" });
    }
  });

  return httpServer;
}
