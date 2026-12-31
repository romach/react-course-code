import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button.tsx";

const menuLinkClass = buttonVariants({
  variant: "ghost",
  className:
    "text-muted-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground",
});

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: PageNotFound,
});

function RootLayout() {
  return (
    <>
      <header className="border-b">
        <nav className="mx-auto flex max-w-3xl items-center gap-1 px-6 py-3">
          <span className="mr-4 font-semibold">Library</span>
          <Link to="/books" className={menuLinkClass}>
            Books
          </Link>
          <Link to="/authors" className={menuLinkClass}>
            Authors
          </Link>
        </nav>
      </header>
      <main className="mx-auto flex max-w-3xl flex-col gap-4 p-6">
        <Outlet />
      </main>
    </>
  );
}

function PageNotFound() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">There is no page at this address.</p>
    </>
  );
}
