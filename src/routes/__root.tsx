import { createRootRoute, HeadContent, Link, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    links: [{ href: appCss, rel: "stylesheet" }],
    meta: [
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { title: "TanStack Start Starter" },
      { charSet: "utf-8" },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="min-h-screen bg-[#faf9f6] font-sans text-black selection:bg-black selection:text-white">
          <header className="flex items-center justify-between border-black border-b-2 px-6 py-4">
            <Link to="/" className="font-bold text-xl uppercase tracking-tighter">
              3D Print Shop
            </Link>
            <nav className="flex items-center gap-6">
              <Link
                to="/finance"
                className="font-semibold text-sm uppercase tracking-widest underline-offset-4 hover:underline"
                activeProps={{ className: "underline" }}
              >
                Finance
              </Link>
              <Link
                to="/case-study"
                className="font-semibold text-sm uppercase tracking-widest underline-offset-4 hover:underline"
                activeProps={{ className: "underline" }}
              >
                Case Study
              </Link>
              <Link
                to="/tools"
                className="font-semibold text-sm uppercase tracking-widest underline-offset-4 hover:underline"
                activeProps={{ className: "underline" }}
              >
                Tools & Equipment
              </Link>
              <Link
                to="/layout"
                className="font-semibold text-sm uppercase tracking-widest underline-offset-4 hover:underline"
                activeProps={{ className: "underline" }}
              >
                Shop Layout
              </Link>
            </nav>
          </header>
          <main>{children}</main>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
