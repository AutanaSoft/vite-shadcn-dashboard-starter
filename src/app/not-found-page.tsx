import { Link } from "react-router"

export function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
      <h2 className="text-lg font-medium">Page not found</h2>
      <Link to="/" className="text-sm underline underline-offset-4">
        Back to home
      </Link>
    </div>
  )
}
