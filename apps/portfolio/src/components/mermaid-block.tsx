"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useState } from "react";

export function MermaidBlock({ code }: { code: string }) {
  const { resolvedTheme } = useTheme();
  const id = useId().replace(/:/g, "");
  const [diagram, setDiagram] = useState<{ svg: string } | { error: string } | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        if (cancelled) return;

        mermaid.initialize({
          startOnLoad: false,
          theme: resolvedTheme === "dark" ? "dark" : "default",
          securityLevel: "loose",
          fontFamily: "inherit",
        });

        const { svg } = await mermaid.render(`mermaid-${id}`, code);
        if (!cancelled) setDiagram({ svg });
      } catch (error) {
        if (!cancelled) {
          setDiagram({ error: error instanceof Error ? error.message : String(error) });
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [code, id, resolvedTheme]);

  const className =
    "my-6 flex justify-center overflow-x-auto rounded-lg border border-line bg-card p-4 [&>svg]:h-auto [&>svg]:max-w-full";

  if (diagram && "svg" in diagram) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: diagram.svg }} />;
  }

  return (
    <div className={className}>
      {diagram ? (
        <pre className="text-sm text-red-500">Mermaid render error: {diagram.error}</pre>
      ) : (
        <div className="text-sm text-muted-foreground font-mono">Loading diagram…</div>
      )}
    </div>
  );
}
