import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { DemoContent } from "@/components/demo-content";

export default function Home() {
  return (
    <div className="flex h-screen flex-col bg-background font-sans">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            One Font Size Formula for Every Screen Format
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            <strong className="text-foreground">The problem:</strong> You
            design a headline that looks great on a 1080×1920 vertical story.
            Now it needs to work on a 468×60 display banner, a dashboard widget,
            and an Ultra HD 8K narrowcasting screen — all from the same
            template. Viewport units like{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">vw</code>{" "}
            and{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">vmin</code>{" "}
            can&apos;t help — they reference the browser window, not the
            container the text lives in.
          </p>
          <p className="mt-2 max-w-3xl text-lg text-muted-foreground">
            <strong className="text-foreground">The solution:</strong> Use{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm font-semibold text-foreground">
              cqmin
            </code>{" "}
            — a CSS unit equal to 1% of the container&apos;s smallest
            dimension. It adapts to any aspect ratio: wide banners, tall
            stories, square widgets, massive digital signage. Wrap it in{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm font-semibold text-foreground">
              max()
            </code>{" "}
            to guarantee a readable minimum. No upper cap, no JavaScript, one
            formula.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              468×60 banner
            </span>
            <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              1080×1920 story
            </span>
            <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              7680×4320 8K screen
            </span>
            <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              font-size: max(12px, 8cqmin)
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            ↓ Drag the handles below to resize each panel and see the formula in
            action across different sizes and aspect ratios.
          </p>
        </div>
      </header>

      <div className="flex-1 p-6">
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-full rounded-lg border"
        >
          <ResizablePanel defaultSize="50%">
            <DemoContent />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="25%">
                <DemoContent />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize="75%">
                <DemoContent />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
