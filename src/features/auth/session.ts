// Mock session, not real security. Replace with Better Auth when the API exists.
import { redirect } from "react-router"

import { authPaths } from "./paths.ts"

export type User = { name: string; email: string }

const KEY = "app.session"

export function getSession(): User | null {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null")
    return typeof value?.name === "string" && typeof value.email === "string"
      ? { name: value.name, email: value.email }
      : null
  } catch {
    return null
  }
}

export function createSession({ name, email }: User) {
  localStorage.setItem(KEY, JSON.stringify({ name, email }))
}

export function destroySession() {
  localStorage.removeItem(KEY)
}

export function requireSession() {
  if (!getSession()) throw redirect(authPaths.signIn)
}

export function guestOnly() {
  if (getSession()) throw redirect("/")
}
