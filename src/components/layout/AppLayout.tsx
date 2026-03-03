import type { ReactNode } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { PenLine, LayoutTemplate } from "lucide-react";
import type { TemplateConfig } from "@/types/template-types";

interface AppLayoutProps {
  config?: TemplateConfig;
  fullScreen?: boolean;
  children: ReactNode;
}

export function AppLayout({ config, fullScreen, children }: AppLayoutProps) {
  const { tenantSlug } = useParams<{ tenantSlug: string }>();
  const location = useLocation();

  const isTemplatesPage = location.pathname.includes("/templates");
  const slug = tenantSlug || "telecombinatie";

  return (
    <div className={fullScreen ? "h-screen flex flex-col bg-background" : "min-h-screen bg-background"}>
      {/* Top bar */}
      <header className="border-b bg-card shrink-0">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          {/* Left: Logo + tenant name */}
          <Link to={`/${slug}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img
              src="/src/assets/reeldigital_logo.png"
              alt="Reel Digital"
              className="h-8 object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "";
              }}
            />
            <span className="text-lg font-semibold" style={{ display: "none" }}>
              Reel Digital
            </span>
          </Link>
          {config && (
            <>
              <span className="text-muted-foreground">/</span>
              <span className="text-sm text-muted-foreground">
                {config.tenantName}
              </span>
            </>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Right: Navigation */}
          <nav className="flex items-center gap-1">
            <Link
              to={`/${slug}`}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                !isTemplatesPage
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <PenLine className="w-4 h-4" />
              Creëer post
            </Link>
            <Link
              to={`/${slug}/templates/new`}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isTemplatesPage
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <LayoutTemplate className="w-4 h-4" />
              Templates
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      {fullScreen ? (
        children
      ) : (
        <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
          {children}
        </main>
      )}
    </div>
  );
}
