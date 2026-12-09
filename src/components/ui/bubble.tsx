"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { ScrollArea } from "./scroll-area";

interface BubbleProps {
  children: React.ReactNode;
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
}

export function Bubble({
  children,
  className,
  open,
  onOpenChange,
  trigger,
}: BubbleProps) {
  const [openState, setOpenState] = React.useState(false);
  const isControlled = open !== undefined;
  const openValue = isControlled ? open : openState;
  const setOpenValue = isControlled ? onOpenChange : setOpenState;

  return (
    <div className="relative inline-block">
      {trigger && (
        <button
          type="button"
          onClick={() => setOpenValue(!openValue)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          {trigger}
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      )}
      
      {openValue && (
        <div
          className={cn(
            "fixed z-50 animate-in fade-in-0 zoom-in-95",
            "max-w-sm min-w-[200px] rounded-lg border border-border bg-popover p-1 shadow-lg"
          )}
        >
          <div className="max-h-60 overflow-y-auto">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}