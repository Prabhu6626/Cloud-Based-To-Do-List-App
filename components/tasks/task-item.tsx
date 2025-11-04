"use client"

import type { Task } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskItemProps {
  task: Task
  onToggle: () => void
  onDelete: () => void
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border bg-card transition-colors hover:bg-accent/50",
        task.completed && "opacity-60",
      )}
    >
      <Checkbox checked={task.completed} onCheckedChange={onToggle} className="mt-1" />

      <div className="flex-1 min-w-0">
        <h3 className={cn("font-medium text-balance", task.completed && "line-through text-muted-foreground")}>
          {task.title}
        </h3>
        {task.description && <p className="text-sm text-muted-foreground mt-1 text-pretty">{task.description}</p>}
        <p className="text-xs text-muted-foreground mt-2">
          {new Date(task.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={onDelete}
        className="shrink-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Delete task</span>
      </Button>
    </div>
  )
}
