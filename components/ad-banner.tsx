"use client"

interface AdBannerProps {
  position: "top" | "bottom"
}

export function AdBanner({ position }: AdBannerProps) {
  return (
    <div className={`w-full bg-muted border-y border-border ${position === "top" ? "border-t-0" : "border-b-0"}`}>
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center min-h-[90px] bg-card border border-dashed border-muted-foreground/30 rounded-lg">
          <p className="text-sm text-muted-foreground">Advertisement</p>
        </div>
      </div>
    </div>
  )
}
