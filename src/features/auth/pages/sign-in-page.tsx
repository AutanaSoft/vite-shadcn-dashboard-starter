import { useNavigate } from "react-router"

import { LoginForm } from "@/features/auth/components/login-form"
import type { SignInValues } from "@/features/auth/schemas"
import { createSession } from "@/features/auth/session"

export function SignInPage() {
  const navigate = useNavigate()

  function handleSignIn({ email }: SignInValues) {
    createSession({ name: email.split("@")[0], email })
    navigate("/", { replace: true })
  }

  return <LoginForm onSubmit={handleSignIn} />
}
