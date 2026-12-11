import { useNavigate } from "react-router"

import { SignupForm } from "@/features/auth/components/signup-form"
import type { SignUpValues } from "@/features/auth/schemas"
import { createSession } from "@/features/auth/session"

export function SignUpPage() {
  const navigate = useNavigate()

  function handleSignUp(values: SignUpValues) {
    createSession(values)
    navigate("/", { replace: true })
  }

  return <SignupForm onSubmit={handleSignUp} />
}
