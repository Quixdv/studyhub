"use client";

import { cn } from "@/lib/utils";
import { GitBranchIcon, ChevronRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface AIBranchProps {
  branches: Array<{
    id: string;
    label: string;
    isActive?: boolean;
  }>;
  activeBranchId?: string;
  onSwitchBranch: (branchId: string) => void;
  onNewBranch?: () => void;
  className?: string;
}

export function AIBranch({
  branches,
  activeBranchId,
  onSwitchBranch,
  onNewBranch,
  className,
}: AIBranchProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <GitBranchIcon className="h-4 w-4" />
          <span>Větev</span>
          <ChevronRightIcon className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {branches.map((branch) => (
          <DropdownMenuItem
            key={branch.id}
            onClick={() => onSwitchBranch(branch.id)}
            className={cn(
              "flex items-center gap-2",
              branch.isActive && "text-primary font-medium"
            )}
          >
            {branch.isActive && <span className="text-primary">●</span>}
            <span className="flex-1">{branch.label}</span>
            {branch.isActive && <span className="text-primary">✓</span>}
          </DropdownMenuItem>
        ))}
        <li className="border-t py-1" />
        <DropdownMenuItem
          onClick={onNewBranch}
          className="flex items-center gap-2 text-primary"
        >
          <span>+</span>
          <span>Nová větev</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}