import assert from "node:assert/strict"
import { beforeEach, test } from "node:test"
import { signInSchema, signUpSchema } from "../src/features/auth/schemas.ts"
import { createSession, destroySession, getSession, guestOnly, requireSession } from "../src/features/auth/session.ts"

const store = new Map<string, string>()
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  },
})
beforeEach(() => store.clear())

const user = { name: "Ana", email: "ana@example.com" }
const redirectsTo = (path: string) => (r: unknown) => r instanceof Response && r.headers.get("Location") === path

test("schemas", () => {
  assert.ok(signInSchema.safeParse({ email: user.email, password: "x" }).success)
  assert.ok(!signInSchema.safeParse({ email: "ana", password: "" }).success)
  const valid = { ...user, password: "12345678", confirmPassword: "12345678" }
  assert.ok(signUpSchema.safeParse(valid).success)
  assert.ok(!signUpSchema.safeParse({ ...valid, name: "   " }).success)
  assert.ok(
    !signUpSchema.safeParse({
      ...valid,
      password: "1234567",
      confirmPassword: "1234567",
    }).success
  )
  const mismatch = signUpSchema.safeParse({
    ...valid,
    confirmPassword: "87654321",
  })
  assert.deepEqual(mismatch.error?.issues[0].path, ["confirmPassword"])
})

test("session lifecycle never stores a password", () => {
  createSession({ ...user, password: "secret" } as typeof user)
  assert.deepEqual(getSession(), user)
  assert.ok(![...store.values()].join().includes("secret"))
  destroySession()
  assert.equal(getSession(), null)
})

test("corrupted session counts as signed out", () => {
  for (const raw of ["{", "null", "42", '{"name":1}']) {
    store.set("app.session", raw)
    assert.equal(getSession(), null)
  }
})

test("guards", () => {
  assert.throws(() => requireSession(), redirectsTo("/sign-in"))
  assert.doesNotThrow(() => guestOnly())
  createSession(user)
  assert.doesNotThrow(() => requireSession())
  assert.throws(() => guestOnly(), redirectsTo("/"))
})
