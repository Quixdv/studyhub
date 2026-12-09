"use client";

import { cn } from "@/lib/utils";
import { SendIcon, PaperclipIcon, MicIcon, SparklesIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useState, useRef, useCallback } from "react";

export interface AIInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

export function AIInput({
  onSendMessage,
  disabled,
  placeholder = "Napiš zprávu... (Shift+Enter pro nový řádek)",
  className,
}: AIInputProps) {
  const [value, setValue] = useState("");
  const [showAttachments, setShowAttachments] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (value.trim() && !disabled) {
        onSendMessage(value.trim());
        setValue("");
      }
    },
    [value, disabled, onSendMessage]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (value.trim() && !disabled) {
          onSendMessage(value.trim());
          setValue("");
        }
      }
    },
    [value, disabled, onSendMessage]
  );

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && e.shiftKey) {
        // Allow new line on Shift+Enter
        return;
      }
    },
    []
  );

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-end gap-2">
        <div className="relative flex-1">
          <Textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            placeholder={placeholder}
            disabled={disabled}
            className="min-h-[44px] max-h-48 resize-none pr-12"
            rows={1}
          />
          <div className="absolute bottom-1 right-1 flex items-center gap-1">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setShowAttachments(!showAttachments)}
                    disabled={disabled}
                  >
                    <PaperclipIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Připojit soubor</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    disabled={disabled}
                  >
                    <MicIcon className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">Hlasový vstup</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <Button
          type="submit"
          disabled={disabled || !value.trim()}
          className="h-10 w-10 shrink-0 rounded-full"
          aria-label="Odeslat zprávu"
        >
          <SendIcon className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <SparklesIcon className="h-3 w-3" />
          <span>Shift+Enter pro nový řádek, Enter pro odeslání</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <ChevronDownIcon className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="flex items-center gap-2">
              <span>✨</span>
              <span>Vysvětlit téma</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2">
              <span>❓</span>
              <span>Generovat otázky</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2">
              <span>📋</span>
              <span>Vytvořit tahák</span>
            </DropdownMenuItem>
            <li className="border-t py-1" />
            <DropdownMenuItem className="flex items-center gap-2 text-primary">
              <span>+</span>
              <span>Vlastní prompt</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </form>
  );
}

function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prev: S) => S)) => void] {
  const [state, setState] = React.useState(initialState);
  return [state, setState];
}

import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";