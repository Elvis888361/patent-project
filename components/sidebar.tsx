"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PanelLeft, Plus, Trash2 } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"

interface SidebarProps {
  onNewChat?: () => void
  onDeleteChat?: () => void
  isCollapsed?: boolean
  onToggleCollapse?: () => void
}

export function Sidebar({ onNewChat, onDeleteChat, isCollapsed = false, onToggleCollapse }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNewChat = () => {
    console.log("[askreza] New chat clicked")
    onNewChat?.()
  }

  const handleDeleteChat = () => {
    console.log("[askreza] Delete chat clicked")
    if (confirm("Are you sure you want to delete this conversation?")) {
      onDeleteChat?.()
    }
  }

  const handleToggleSidebar = () => {
    console.log("[askreza] Toggle sidebar clicked, current state:", isCollapsed)
    onToggleCollapse?.()
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r border-border">
      <div className="p-3 border-b border-border flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-muted flex-shrink-0">
            <Image src="/favicon-128x128.png" alt="AskReza" width={32} height={32} className="object-contain" />
          </div>
          {!isCollapsed && <span className="text-sm font-semibold text-foreground truncate">AskReza</span>}
        </div>
        {!isCollapsed && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={handleDeleteChat}
              title="Delete conversation"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-accent hover:text-accent-foreground transition-colors"
              onClick={handleNewChat}
              title="New conversation"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {!isCollapsed && (
        <>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="text-xs font-medium text-muted-foreground px-3 py-2">Today</div>
            <div className="space-y-1">
              <button
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-foreground"
                onClick={handleNewChat}
              >
                New conversation
              </button>
            </div>
            <div className="mt-8 px-3 text-xs text-muted-foreground">
              You have reached the end of your chat history.
            </div>
          </div>

          <div className="p-3 border-t border-border">
            <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0" />
              <span className="text-sm text-foreground">Guest</span>
              <svg
                className="w-4 h-4 ml-auto text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </>
      )}
    </div>
  )

  return (
    <>
      <div
        className={`hidden md:flex flex-shrink-0 transition-all duration-300 ease-in-out relative ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 z-20 h-8 w-8 hover:bg-accent hover:text-accent-foreground transition-colors ${
            isCollapsed ? "left-4" : "left-56"
          }`}
          onClick={handleToggleSidebar}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <PanelLeft className="h-4 w-4" />
        </Button>
        <SidebarContent />
      </div>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden fixed top-4 left-4 z-50 bg-card shadow-md">
            <PanelLeft className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  )
}
