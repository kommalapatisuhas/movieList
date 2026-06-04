import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import './index.css'

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="flex gap-6 items-center">
        <Link 
          to="/" 
          className="[&.active]:font-bold [&.active]:text-blue-400"
          activeOptions={{ exact: true }}
        >
          Home
        </Link>
        <Link 
          to="/moodsearchpage" 
          className="[&.active]:font-bold [&.active]:text-blue-400"
        >
          Mood Search
        </Link>
      </div>
      {/* <hr /> */}

      {/* This is CRITICAL: This is where your index.jsx and mood.jsx content will show up */}
      <main className="p-4">
        <Outlet />
      </main>

      {/* Helpful for debugging your routes while you build */}
      <TanStackRouterDevtools />
    </>
  ),
})