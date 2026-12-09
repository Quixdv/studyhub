"use client";

import { cn } from "@/lib/utils";
import { FileTextIcon, GlobeIcon, ExternalLinkIcon, BookOpenIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AISourceData } from "./AIConversation";
import { cn } from "@/lib/utils";

export interface AISourceProps {
  source: AISourceData;
}

export function AISource({ source }: AISourceProps) {
  const getIcon = () => {
    switch (source.type) {
      case "note": return BookOpenIcon;
      case "exam": return FileTextIcon;
      case "qa": return FileTextIcon;
      case "web": return GlobeIcon;
      default: return FileTextIcon;
    }
  };

  const getTypeLabel = () => {
    switch (source.type) {
      case "note": return "Zápis";
      case "exam": return "Test";
      case "qa": return "Poradna";
      case "web": return "Web";
      default: return "Zdroj";
    }
  };

  const Icon = getIcon();

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="outline" className="text-xs">
            {getTypeLabel()}
          </Badge>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline"
            >
              <ExternalLinkIcon className="inline h-3 w-3" />
              Otevřít
            </a>
          )}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{source.excerpt}</p>
        <p className="text-xs text-muted-foreground/70 mt-1">{source.title}</p>
      </div>
    </div>
  );
}