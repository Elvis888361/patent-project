import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center bg-muted">
            <Image src="/favicon-128x128.png" alt="AskReza Logo" width={48} height={48} className="object-contain" />
          </div>
          {/* </CHANGE> */}
          <div>
            <h1 className="text-lg font-semibold text-foreground">AskReza™</h1>
            <p className="text-xs text-muted-foreground">patents.askreza.ai</p>
          </div>
        </div>
        <Link
          href="https://www.paypal.com/donate/?hosted_button_id=CDEBX9WHRKK5W"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.067 8.478c.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 0 0-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 0 1-.795.68H8.937a.5.5 0 0 1-.493-.582l.015-.082.943-5.983c.069-.438.455-.768.9-.768h1.31c3.117 0 5.555-1.267 6.27-4.928.3-1.556.05-2.851-.764-3.757a3.334 3.334 0 0 0-.44-.412c.193.036.384.088.57.157.639.238 1.155.577 1.52 1.015z" />
              <path d="M9.145 7.883c.069-.438.455-.768.9-.768h5.656c.68 0 1.314.093 1.887.28.14.046.276.096.41.152.638.27 1.134.654 1.47 1.153.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 0 0-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 0 1-.795.68H8.338a.5.5 0 0 1-.493-.582l.963-6.112.675-4.293z" />
            </svg>
            Support Us
          </Button>
        </Link>
      </div>
    </header>
  )
}
