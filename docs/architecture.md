# Architecture

## Folders

```text
src/
├── main.tsx            ThemeProvider + RouterProvider
├── app/                Composition root: knows every feature
│   ├── router.tsx
│   ├── navigation.tsx  Sidebar and user menu entries
│   ├── dashboard-layout.tsx    Session, user and logout
│   ├── dashboard-template.tsx  Sidebar, header and content
│   └── ...             404, error and loading screens
├── components/         Shared components (components/ui is shadcn/ui)
├── hooks/  lib/
└── features/
    └── <feature>/
        ├── paths.ts    Feature URLs
        ├── routes.tsx  Its routes, each page lazy loaded
        ├── components/
        ├── templates/
        └── pages/
```

## Rules

1. `app` imports from `features`; `features` import from `components`, `hooks` and `lib`. Never the other way round, and
   never feature to feature.
2. A **layout** handles session and data, a **template** only arranges, a **page** owns data and handlers.
3. A page defines the submit handler and passes it as `onSubmit`. The form owns `useForm` with `zodResolver`.

## Routing

React Router in data mode. `/sign-in` and `/sign-up` are public and redirect to `/` when there is a session. Everything
else is private, including the 404.

## Adding a feature

1. Create `src/features/reports/` with `paths.ts`:

   ```ts
   export const reportsPaths = { reports: "/reports" }
   ```

2. Add the page in `pages/reports-page.tsx`, then `routes.tsx`:

   ```tsx
   import type { RouteObject } from "react-router"

   import { reportsPaths } from "@/features/reports/paths"

   export const reportsRoutes: RouteObject[] = [
     {
       path: reportsPaths.reports,
       lazy: async () => ({
         Component: (await import("./pages/reports-page")).ReportsPage,
       }),
     },
   ]
   ```

3. In `src/app/router.tsx`, add `...reportsRoutes` to the dashboard children.
4. In `src/app/navigation.tsx`, add the menu entry.

## Replacing the mock session

`src/features/auth/session.ts` stores a user in `localStorage`. Swap `getSession`, `createSession` and `destroySession`
for your auth provider and keep `requireSession` and `guestOnly` as the route middleware. An async session check also
needs `await` in those guards and in `dashboard-layout.tsx`.
