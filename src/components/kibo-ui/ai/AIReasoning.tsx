"use client";

import { cn } from "@/lib/utils";
import { BrainIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useState } from "react";

export interface AIReasoningProps {
  reasoning: string;
  steps?: Array<{
    title: string;
    content: string;
    status: "pending" | "active" | "completed";
  }>;
  className?: string;
}

export function AIReasoning({ reasoning, steps, className }: AIReasoningProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn("mt-4 p-4 rounded-lg bg-muted/50 border border-border/50", className)}>
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span>Myšlenkový postup AI</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 ml-auto"
          onClick={() => setExpanded(!expanded)}
        >
          <ChevronRightIcon
            className={`h-3 w-3 transition-transform ${!expanded ? "rotate-90" : ""}`}
          />
        </Button>
      </div>

      {expanded && (
        <div className="space-y-3 pt-3 border-t">
          {steps && steps.length > 0 ? (
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-lg transition-colors",
                    step.status === "active" && "bg-primary/10 border border-primary/20",
                    step.status === "completed" && "bg-green-500/10 border border-green-500/20",
                    step.status === "pending" && "opacity-50"
                  )}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium">
                    {step.status === "completed" && <span className="text-green-600">✓</span>}
                    {step.status === "active" && (
                      <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                    )}
                    {step.status === "pending" && <span className="text-muted-foreground">{index + 1}</span>}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{step.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.content}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none text-sm">
              {reasoning}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prev: S) => S)) => void] {
  const [state, setState] = React.useState(initialState);
  return [state, setState];
}

import React from "react";