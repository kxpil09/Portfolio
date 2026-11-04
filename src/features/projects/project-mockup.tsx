import Image from "next/image";
import { cn } from "@/lib/utils";

function WindowChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border/60 bg-secondary/50 px-3 py-2">
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
      <span className="ml-3 truncate rounded-md bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

/** Animated candlestick + signal feed mock for the trading platform. */
function TraderMock() {
  const candles = [
    [40, 22],
    [30, 30],
    [52, 18],
    [26, 40],
    [44, 26],
    [20, 46],
    [54, 20],
    [34, 32],
    [48, 24],
    [28, 38],
    [50, 22],
    [38, 28],
  ];
  return (
    <div className="grid grid-cols-3 gap-3 p-4">
      <div className="col-span-2 rounded-lg border border-border/50 bg-background/40 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-medium text-foreground">
            NIFTY · 1m
          </span>
          <span className="rounded bg-green-500/15 px-1.5 py-0.5 text-[9px] font-medium text-green-400">
            ▲ 0.62%
          </span>
        </div>
        <div className="flex h-20 items-end gap-1">
          {candles.map(([h, t], i) => (
            <div
              key={i}
              className="relative flex flex-1 flex-col items-center justify-end"
            >
              <span
                className={cn(
                  "w-px",
                  i % 3 === 1 ? "bg-red-400/60" : "bg-green-400/60",
                )}
                style={{ height: `${t}%` }}
              />
              <span
                className={cn(
                  "w-full rounded-[1px]",
                  i % 3 === 1 ? "bg-red-400/70" : "bg-green-400/70",
                )}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {[
          { t: "BUY", s: "RELIANCE", c: "text-green-400 bg-green-500/15" },
          { t: "SELL", s: "TCS", c: "text-red-400 bg-red-500/15" },
          { t: "BUY", s: "HDFCBANK", c: "text-green-400 bg-green-500/15" },
        ].map((sig) => (
          <div
            key={sig.s}
            className="flex items-center justify-between rounded-md border border-border/50 bg-background/40 px-2 py-1.5"
          >
            <span className="font-mono text-[9px] text-muted-foreground">
              {sig.s}
            </span>
            <span
              className={cn(
                "rounded px-1.5 py-0.5 text-[8px] font-semibold",
                sig.c,
              )}
            >
              {sig.t}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Metric gauges + line graph mock for the monitoring platform. */
const MOCKS: Record<
  string,
  { label: string; render: () => React.ReactNode }
> = {
  thetradecartel: {
    label: "thetradecartel.in · live dashboard",
    render: () => <TraderMock />,
  },
};

/** Real screenshots from the repos; take precedence over the CSS mocks. */
const IMAGES: Record<string, { label: string; src: string; w: number; h: number }> = {
  thetradecartel: {
    label: "thetradecartel.in",
    src: "/images/projects/thetradecartel-home.png",
    w: 1440,
    h: 900,
  },
  healthmeal: {
    label: "healthmeal.vercel.app",
    src: "/images/projects/healthmeal-01-fat-loss.png",
    w: 1280,
    h: 1000,
  },
  systemlens: {
    label: "systemlens · grafana",
    src: "/images/projects/systemlens-1.png",
    w: 1407,
    h: 789,
  },
};

export function ProjectMockup({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const img = IMAGES[slug];
  const mock = MOCKS[slug];
  if (!img && !mock) return null;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/60 bg-card/80 shadow-2xl shadow-black/20 backdrop-blur-sm",
        className,
      )}
    >
      <WindowChrome label={(img ?? mock)!.label} />
      {img ? (
        <Image
          src={img.src}
          alt={`${slug} screenshot`}
          width={img.w}
          height={img.h}
          className="max-h-72 w-full object-cover object-top"
        />
      ) : (
        mock!.render()
      )}
    </div>
  );
}
