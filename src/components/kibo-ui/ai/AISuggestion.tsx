"use client";

import { cn } from "@/lib/utils";
import { SparklesIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AISuggestionProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export function AISuggestion({ text, onClick, className }: AISuggestionProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="flex items-center gap-1.5"
      onClick={onClick}
    >
      <span className="text-muted-foreground text-xs">✨</span>
      <span className="text-sm">{text}</span>
    </Button>
  );
}