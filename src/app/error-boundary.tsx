import { useEffect } from "react"
import { useRouteError } from "react-router"

export function ErrorBoundary() {
  const error = useRouteError()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div role="alert" className="flex min-h-svh flex-col items-center justify-center gap-2 p-6 text-center">
      <h1 className="text-lg font-medium">Something went wrong</h1>
      {/* A full reload, so a failed lazy chunk is requested again. */}
      <a href="/" className="text-sm underline underline-offset-4">
        Back to home
      </a>
    </div>
  )
}
