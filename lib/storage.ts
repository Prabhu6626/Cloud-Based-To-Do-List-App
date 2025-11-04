/**
 * Cloud Storage Simulation Layer
 * Uses localStorage to simulate cloud database operations
 * In production, this would connect to a real database like Supabase
 */

export interface User {
  id: string
  name: string
  email: string
  password: string
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description?: string
  completed: boolean
  userId: string
  createdAt: string
  updatedAt: string
}

// User operations
export const userStorage = {
  getAll(): User[] {
    if (typeof window === "undefined") return []
    return JSON.parse(localStorage.getItem("users") || "[]")
  },

  findByEmail(email: string): User | undefined {
    return this.getAll().find((u) => u.email === email)
  },

  create(user: Omit<User, "id" | "createdAt">): User {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    const users = this.getAll()
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    return newUser
  },

  authenticate(email: string, password: string): User | null {
    const user = this.findByEmail(email)
    if (user && user.password === password) {
      return user
    }
    return null
  },
}

// Task operations
export const taskStorage = {
  getAll(): Task[] {
    if (typeof window === "undefined") return []
    return JSON.parse(localStorage.getItem("tasks") || "[]")
  },

  getByUserId(userId: string): Task[] {
    return this.getAll().filter((task) => task.userId === userId)
  },

  create(task: Omit<Task, "id" | "createdAt" | "updatedAt">): Task {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const tasks = this.getAll()
    tasks.push(newTask)
    localStorage.setItem("tasks", JSON.stringify(tasks))
    return newTask
  },

  update(taskId: string, updates: Partial<Omit<Task, "id" | "userId" | "createdAt">>): Task | null {
    const tasks = this.getAll()
    const index = tasks.findIndex((t) => t.id === taskId)

    if (index === -1) return null

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    localStorage.setItem("tasks", JSON.stringify(tasks))
    return tasks[index]
  },

  delete(taskId: string): boolean {
    const tasks = this.getAll()
    const filtered = tasks.filter((t) => t.id !== taskId)

    if (filtered.length === tasks.length) return false

    localStorage.setItem("tasks", JSON.stringify(filtered))
    return true
  },

  toggleComplete(taskId: string): Task | null {
    const tasks = this.getAll()
    const task = tasks.find((t) => t.id === taskId)

    if (!task) return null

    return this.update(taskId, { completed: !task.completed })
  },
}

// Current user session
export const sessionStorage = {
  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null
    const userJson = localStorage.getItem("currentUser")
    return userJson ? JSON.parse(userJson) : null
  },

  setCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user))
  },

  clearCurrentUser(): void {
    localStorage.removeItem("currentUser")
  },

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  },
}
