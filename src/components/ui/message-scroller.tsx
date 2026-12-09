"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface MessageScrollerProps {
  children: React.ReactNode;
  className?: string;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
  scrollRef?: React.RefObject<HTMLDivElement>;
}

export function MessageScroller({
  children,
  className,
  onScroll,
  scrollRef,
}: MessageScrollerProps) {
  return (
    <div
      ref={scrollRef}
      onScroll={onScroll}
      className={cn(
        "flex flex-col overflow-y-auto",
        "scrollbar-thin scrollbar-track-transparent scrollbar-thumb-muted/30",
        className
      )}
    >
      {children}
    </div>
  );
}