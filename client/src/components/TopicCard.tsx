import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Languages, PenTool, LucideIcon } from "lucide-react";

interface TopicCardProps {
  title: string;
  description: string;
  icon: "articles" | "prepositions" | "verbs";
  progress: number;
  totalChapters: number;
  completedChapters: number;
  onClick: () => void;
}

const iconMap: Record<string, LucideIcon> = {
  articles: BookOpen,
  prepositions: Languages,
  verbs: PenTool,
};

const colorMap: Record<string, string> = {
  articles: "bg-primary/10 text-primary",
  prepositions: "bg-secondary/10 text-secondary",
  verbs: "bg-violet-500/20 text-violet-700 dark:bg-violet-400/20 dark:text-violet-300",
};

export default function TopicCard({
  title,
  description,
  icon,
  progress,
  totalChapters,
  completedChapters,
  onClick,
}: TopicCardProps) {
  const IconComponent = iconMap[icon];
  const colorClasses = colorMap[icon];

  return (
    <Card 
      className="hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 h-full flex flex-col"
      onClick={onClick}
      data-testid={`card-topic-${icon}`}
    >
      <CardHeader className="flex-1">
        <div className={`w-14 h-14 rounded-lg ${colorClasses} flex items-center justify-center mb-4`}>
          <IconComponent className="w-7 h-7" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{completedChapters} von {totalChapters} Kapiteln</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <Button className="w-full" data-testid={`button-start-${icon}`}>
            {completedChapters > 0 ? "Weiterlernen" : "Los geht's!"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
