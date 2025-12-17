"use client";

import { Chat } from "@/components/chat";
import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";
import { generateId } from "ai";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [id, setId] = useState(generateId());
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleNewChat = () => {
    setId(generateId());
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onNewChat={handleNewChat}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="border-b border-border bg-card px-4 md:px-6 py-3 flex items-center justify-end gap-2">
          <Link
            href="https://www.paypal.com/donate/?hosted_button_id=CDEBX9WHRKK5W"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-transparent hover:bg-accent transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.067 8.478c.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 0 0-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 0 1-.795.68H8.937a.5.5 0 0 1-.493-.582l.015-.082.943-5.983c.069-.438.455-.768.9-.768h1.31c3.117 0 5.555-1.267 6.27-4.928.3-1.556.05-2.851-.764-3.757a3.334 3.334 0 0 0-.44-.412c.193.036.384.088.57.157.639.238 1.155.577 1.52 1.015z" />
                <path d="M9.145 7.883c.069-.438.455-.768.9-.768h5.656c.68 0 1.314.093 1.887.28.14.046.276.096.41.152.638.27 1.134.654 1.47 1.153.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 0 0-.794.68l-.04.22-.63 3.993-.028.15a.805.805 0 0 1-.795.68H8.338a.5.5 0 0 1-.493-.582l.963-6.112.675-4.293z" />
              </svg>
              <span className="hidden sm:inline">Support Us</span>
            </Button>
          </Link>
        </div>
        <Chat key={id} id={id} initialMessages={[]} />
      </div>
    </div>
  );
}
