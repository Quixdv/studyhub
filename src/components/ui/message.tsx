"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import { ScrollArea } from "./scroll-area";

interface MessageProps {
  author: string;
  authorEmail: string;
  content: string;
  timestamp: string;
  isOwn?: boolean;
  isImpersonated?: boolean;
  avatar?: string;
  className?: string;
}

export function Message({
  author,
  authorEmail,
  content,
  timestamp,
  isOwn = false,
  isImpersonated = false,
  avatar,
  className,
}: MessageProps) {
  const initials = author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={cn(
        "flex gap-2 max-w-[85%]",
        isOwn ? "justify-end" : "justify-start",
        "animate-in fade-in slide-in-from-bottom-2 duration-200"
      )}
      data-author={authorEmail}
    >
      {!isOwn && (
        <div className="flex-shrink-0 mt-0.5">
          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center overflow-hidden">
            <img
              src={avatar}
              alt={author}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="text-xs font-medium text-muted-foreground">
              {avatar ? "" : author.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
            </span>
          </div>
        </div>
      )}

      <div
        className={cn(
          "relative rounded-2xl px-4 py-2 max-w-[85%]",
          isOwn
            ? "bg-primary text-primary-foreground rounded-tr-lg rounded-br-none"
            : "bg-muted/50 border border-border/50 rounded-tl-lg rounded-bl-none"
        )}
      >
        {!isOwn && (
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-xs font-medium text-muted-foreground/80">{author}</span>
            {isImpersonated && (
              <span className="text-[10px] px-1.5 py-0.5 bg-destructive/20 text-destructive/80 rounded-full font-medium">
                Impersonated
              </span>
            )}
          </div>
        )}

        <p className="text-sm whitespace-pre-wrap break-words">{content}</p>

        <div className="flex items-center justify-end gap-2 mt-1.5">
          <span className="text-[10px] text-muted-foreground/60">
            {new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>
      </div>
    </div>
  );
}