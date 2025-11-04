"use server"

/**
 * Server Actions for Task CRUD Operations
 * These simulate serverless backend functions
 * In production, these would connect to a real database
 */

import { revalidatePath } from "next/cache"

export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  userId: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskInput {
  title: string
  description?: string
  userId: string
}

export interface UpdateTaskInput {
  id: string
  title?: string
  description?: string
  completed?: boolean
}

/**
 * Create a new task
 */
export async function createTask(input: CreateTaskInput) {
  try {
    // Validate input
    if (!input.title.trim()) {
      return { error: "Title is required" }
    }

    if (!input.userId) {
      return { error: "User ID is required" }
    }

    // In production, this would be a database insert
    // For now, we return the task structure that the client will save
    const task: Task = {
      id: Date.now().toString(),
      title: input.title.trim(),
      description: input.description?.trim(),
      completed: false,
      userId: input.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    revalidatePath("/dashboard")
    return { task }
  } catch (error) {
    return { error: "Failed to create task" }
  }
}

/**
 * Update an existing task
 */
export async function updateTask(input: UpdateTaskInput) {
  try {
    if (!input.id) {
      return { error: "Task ID is required" }
    }

    // In production, this would be a database update
    const updates = {
      ...(input.title !== undefined && { title: input.title.trim() }),
      ...(input.description !== undefined && { description: input.description?.trim() }),
      ...(input.completed !== undefined && { completed: input.completed }),
      updatedAt: new Date().toISOString(),
    }

    revalidatePath("/dashboard")
    return { updates }
  } catch (error) {
    return { error: "Failed to update task" }
  }
}

/**
 * Toggle task completion status
 */
export async function toggleTaskComplete(taskId: string) {
  try {
    if (!taskId) {
      return { error: "Task ID is required" }
    }

    // In production, this would toggle in the database
    revalidatePath("/dashboard")
    return { success: true }
  } catch (error) {
    return { error: "Failed to toggle task" }
  }
}

/**
 * Delete a task
 */
export async function deleteTask(taskId: string) {
  try {
    if (!taskId) {
      return { error: "Task ID is required" }
    }

    // In production, this would be a database delete
    revalidatePath("/dashboard")
    return { success: true }
  } catch (error) {
    return { error: "Failed to delete task" }
  }
}

/**
 * Get all tasks for a user
 */
export async function getUserTasks(userId: string) {
  try {
    if (!userId) {
      return { error: "User ID is required" }
    }

    // In production, this would query the database
    // For now, the client handles this with localStorage
    return { success: true }
  } catch (error) {
    return { error: "Failed to fetch tasks" }
  }
}
