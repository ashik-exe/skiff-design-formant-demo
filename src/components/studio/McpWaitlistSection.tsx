import { ArrowRight, CheckCircle2, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "skiff_mcp_waitlist_email";

export function McpWaitlistSection() {
  const [email, setEmail] = useState("");
  const [savedEmail, setSavedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) setSavedEmail(stored);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Enter your work or studio email first.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    window.localStorage.setItem(STORAGE_KEY, trimmed);
    setSavedEmail(trimmed);
    setEmail("");
    toast.success("You're on the Skiff MCP early-access list");
  };

  return (
    <section id="mcp" className="overflow-x-clip border-t border-border/70 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-cobalt-soft px-3 py-1 text-xs font-medium text-cobalt-deep">
            <span>MCP Server</span>
            <span>·</span>
            <span>Coming Soon</span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Let your coding agent fetch verified Skiff primitives.
          </h2>

          <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
            Connect <code className="font-mono text-sm text-foreground">@skiff/mcp</code> to your
            editor so agents install accessible, design-token-aligned components with exact spring
            timings instead of guessing boilerplate.
          </p>

          {savedEmail ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cobalt/30 bg-cobalt-soft/70 px-4 py-3.5 text-sm text-cobalt-deep">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 shrink-0 text-cobalt" />
                <span>
                  Reserved early access for <strong>{savedEmail}</strong> (saved locally in this
                  browser).
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  window.localStorage.removeItem(STORAGE_KEY);
                  setSavedEmail(null);
                }}
                className="cursor-pointer text-xs font-medium underline underline-offset-4"
              >
                Use another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-md space-y-2">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@studio.com"
                  aria-label="Email address for MCP early access"
                  className="h-11 flex-1 rounded-xl border border-border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cobalt focus:bg-background focus:outline-hidden focus:ring-2 focus:ring-cobalt/15"
                />
                <Button type="submit" variant="obsidian" size="lg">
                  Join waitlist
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              {error && <p className="text-xs font-medium text-destructive">{error}</p>}
            </form>
          )}
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="max-w-full overflow-hidden rounded-2xl border border-border bg-obsidian text-obsidian-foreground shadow-lg">
            <div className="flex items-center justify-between border-b border-hero-foreground/10 px-4 py-3 text-xs text-dock-muted">
              <span className="inline-flex items-center gap-2 font-mono">
                <Terminal className="size-3.5 text-cobalt-glow" />
                skiff-mcp · preview
              </span>
              <span className="font-mono text-[11px]">v0.4-rc</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-6">
              <code>{`> mcp.call("skiff/get_component", {
    id: "cobalt-switch",
    format: "react-tailwind-v4",
    tokens: "oklch"
  })

✓ Resolved CobaltSwitch (1.2 kB · zero runtime deps)
✓ Checked contrast ratio: 7.4:1 (WCAG AAA)
✓ Injected spring token: cubic-bezier(0.34, 1.45, 0.64, 1)`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}