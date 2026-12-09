"use client";

import { cn } from "@/lib/utils";
import { AIMessage } from "./AIMessage";
import { AIInput } from "./AIInput";

export interface AIMessageData {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  reasoning?: string;
  sources?: AISourceData[];
  suggestions?: string[];
  branchId?: string;
}

export interface AISourceData {
  id: string;
  title: string;
  type: "note" | "exam" | "qa" | "web";
  excerpt: string;
  url?: string;
}

export interface AIConversationProps {
  messages: AIMessageData[];
  onSendMessage: (content: string) => void;
  onRegenerate?: (messageId: string) => void;
  onBranch?: (messageId: string, branchId: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function AIConversation({
  messages,
  onSendMessage,
  onRegenerate,
  onBranch,
  isLoading,
  className,
}: AIConversationProps) {
  return (
    <div className="flex flex-col h-full overflow-hidden bg-background">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <AIMessage
            key={message.id}
            message={message}
            onRegenerate={onRegenerate}
            onBranch={onBranch}
          />
        ))}
        {isLoading && (
          <div className="flex items-center justify-center py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <span>AI přemýšlí...</span>
            </div>
          </div>
        )}
      </div>
      <div className="border-t p-4">
        <AIInput onSendMessage={onSendMessage} disabled={isLoading} />
      </div>
    </div>
  );
}