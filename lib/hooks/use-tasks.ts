"use client"

import { useState, useCallback } from "react"
import { taskStorage, type Task } from "@/lib/storage"
import { createTask, updateTask, deleteTask as deleteTaskAction, toggleTaskComplete } from "@/app/actions/tasks"

/**
 * Custom hook for managing tasks with CRUD operations
 * Combines client-side state with server actions
 */
export function useTasks(userId: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load tasks from storage
  const loadTasks = useCallback(() => {
    try {
      const userTasks = taskStorage.getByUserId(userId)
      setTasks(userTasks)
    } catch (err) {
      setError("Failed to load tasks")
    }
  }, [userId])

  // Create a new task
  const addTask = useCallback(
    async (title: string, description?: string) => {
      setIsLoading(true)
      setError(null)

      try {
        // Call server action for validation
        const result = await createTask({ title, description, userId })

        if (result.error) {
          setError(result.error)
          return false
        }

        if (result.task) {
          // Save to storage
          const newTask = taskStorage.create({
            title,
            description,
            completed: false,
            userId,
          })
          setTasks((prev) => [...prev, newTask])
          return true
        }

        return false
      } catch (err) {
        setError("Failed to create task")
        return false
      } finally {
        setIsLoading(false)
      }
    },
    [userId],
  )

  // Toggle task completion
  const toggleTask = useCallback(async (taskId: string) => {
    setError(null)

    try {
      // Call server action
      const result = await toggleTaskComplete(taskId)

      if (result.error) {
        setError(result.error)
        return false
      }

      // Update storage
      const updatedTask = taskStorage.toggleComplete(taskId)
      if (updatedTask) {
        setTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)))
        return true
      }

      return false
    } catch (err) {
      setError("Failed to toggle task")
      return false
    }
  }, [])

  // Update task details
  const updateTaskDetails = useCallback(async (taskId: string, updates: { title?: string; description?: string }) => {
    setIsLoading(true)
    setError(null)

    try {
      // Call server action
      const result = await updateTask({ id: taskId, ...updates })

      if (result.error) {
        setError(result.error)
        return false
      }

      // Update storage
      const updatedTask = taskStorage.update(taskId, updates)
      if (updatedTask) {
        setTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)))
        return true
      }

      return false
    } catch (err) {
      setError("Failed to update task")
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Delete a task
  const removeTask = useCallback(async (taskId: string) => {
    setError(null)

    try {
      // Call server action
      const result = await deleteTaskAction(taskId)

      if (result.error) {
        setError(result.error)
        return false
      }

      // Delete from storage
      const success = taskStorage.delete(taskId)
      if (success) {
        setTasks((prev) => prev.filter((t) => t.id !== taskId))
        return true
      }

      return false
    } catch (err) {
      setError("Failed to delete task")
      return false
    }
  }, [])

  return {
    tasks,
    isLoading,
    error,
    loadTasks,
    addTask,
    toggleTask,
    updateTaskDetails,
    removeTask,
  }
}
