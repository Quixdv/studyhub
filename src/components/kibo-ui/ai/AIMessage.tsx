"use client";

import { cn } from "@/lib/utils";
import { AIResponse } from "./AIResponse";
import { AISource } from "./AISource";
import { AISuggestion } from "./AISuggestion";
import { AIBranch } from "./AIBranch";
import { AIReasoning } from "./AIReasoning";
import { CheckIcon, CopyIcon, MessageSquareIcon, SparklesIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { AIMessageData, AISourceData } from "./AIConversation";
import { AIBranchProps } from "./AIBranch";

export interface AIMessageProps {
  message: AIMessageData;
  onRegenerate?: (messageId: string) => void;
  onBranch?: (messageId: string, branchId: string) => void;
}

export function AIMessage({ message, onRegenerate, onBranch }: AIMessageProps) {
  const [copied, setCopied] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const [showSources, setShowSources] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(message.content);
    // toast.success("Zkopírováno do schránky");
  };

  return (
    <div className={cn("flex gap-3", message.role === "user" && "flex-row-reverse")}>
      <div
        className={cn(
          "flex-1 max-w-[85%] rounded-2xl p-4",
          message.role === "user"
            ? "bg-primary rounded-tr-lg rounded-bl-none text-primary-foreground"
            : "bg-muted rounded-tl-lg rounded-br-none"
        )}
      >
        {message.role === "assistant" && (
          <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
            <SparklesIcon className="h-3 w-3" />
            <span>AI Asistent</span>
            {message.reasoning && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 ml-auto"
                onClick={() => setShowReasoning(!showReasoning)}
              >
                <ChevronRightIcon
                  className={cn("h-3 w-3 transition-transform", showReasoning && "rotate-90")}
                />
              </Button>
            )}
          </div>
        )}

        <div className="whitespace-pre-wrap break-words text-sm">
          {message.content}
        </div>

        {message.reasoning && showReasoning && (
          <AIReasoning reasoning={message.reasoning} />
        )}

        {message.sources && message.sources.length > 0 && (
          <div className="mt-4">
            <Separator className="mb-2" />
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-muted-foreground">Zdroje</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 ml-auto"
                onClick={() => setShowSources(!showSources)}
              >
                <ChevronRightIcon
                  className={cn("h-3 w-3 transition-transform", showSources && "rotate-90")}
                />
              </Button>
            </div>
            {showSources && (
              <div className="space-y-2">
                {message.sources!.map((source) => (
                  <AISource key={source.id} source={source} />
                ))}
              </div>
            )}
          </div>
        )}

        {message.suggestions && message.suggestions.length > 0 && (
          <div className="mt-4">
            <Separator className="mb-2" />
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-muted-foreground">Návrhy</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {message.suggestions.map((suggestion) => (
                <AISuggestion key={suggestion} text={suggestion} />
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 mt-4 pt-2 border-t">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={copyToClipboard}
                >
                  <CopyIcon className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Zkopírovat</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {message.role === "assistant" && onRegenerate && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => onRegenerate?.(message.id)}
                  >
                    <MessageSquareIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Znovu vygenerovat</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}

          {message.role === "assistant" && message.branchId && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => onBranch?.(message.id, message.branchId!)}
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Přepnout větev</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>
    </div>
  );
}

function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prev: S) => S)) => void] {
  // This is a placeholder - in real implementation use React's useState
  const [state, setState] = React.useState(initialState);
  return [state, setState];
}

// Need to import React
import React from "react";