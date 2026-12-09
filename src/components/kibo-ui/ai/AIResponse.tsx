"use client";

import { cn } from "@/lib/utils";
import { SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AIResponseProps {
  content: string;
  isStreaming?: boolean;
  className?: string;
}

export function AIResponse({ content, isStreaming, className }: AIResponseProps) {
  return (
    <div className={cn("prose prose-sm dark:prose-invert max-w-none", className)}>
      {content}
      {isStreaming && (
        <span className="relative inline-block">
          <span className="inline-block w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="inline-block w-2 h-2 bg-primary rounded-full animate-bounce ml-1" style={{ animationDelay: "150ms" }} />
          <span className="inline-block w-2 h-2 bg-primary rounded-full animate-bounce ml-1" style={{ animationDelay: "300ms" }} />
        </span>
      )}
    </div>
  );
}