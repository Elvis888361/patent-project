"use client"

import { cn } from "@/lib/utils"
import Image from "next/image"
import { Copy, ThumbsUp, ThumbsDown, Check, Edit2, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

interface MessageListProps {
  messages: any[]
  onEdit?: (messageId: string, newText: string) => void
}

export function MessageList({ messages, onEdit }: MessageListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [expandedCode, setExpandedCode] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editText, setEditText] = useState("")

  const handleCopy = async (text: string, messageId: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedId(messageId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleFeedback = (messageId: string, type: "up" | "down") => {
    console.log("[askreza] Feedback:", messageId, type)
  }

  const handleEditStart = (messageId: string, currentText: string) => {
    setEditingId(messageId)
    setEditText(currentText)
  }

  const handleEditCancel = () => {
    setEditingId(null)
    setEditText("")
  }

  const handleEditSend = (messageId: string) => {
    if (editText.trim() && onEdit) {
      onEdit(messageId, editText.trim())
      setEditingId(null)
      setEditText("")
    }
  }

  const renderContent = (textContent: string, messageId: string) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    const parts: Array<{ type: "text" | "code"; content: string; language?: string }> = []
    let lastIndex = 0
    let match

    while ((match = codeBlockRegex.exec(textContent)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: "text", content: textContent.slice(lastIndex, match.index) })
      }
      parts.push({ type: "code", content: match[2], language: match[1] || "text" })
      lastIndex = match.index + match[0].length
    }

    if (lastIndex < textContent.length) {
      parts.push({ type: "text", content: textContent.slice(lastIndex) })
    }

    if (parts.length === 0) {
      return <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{textContent}</p>
    }

    return (
      <div className="space-y-3">
        {parts.map((part, index) => {
          if (part.type === "text") {
            return (
              <p key={index} className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                {part.content}
              </p>
            )
          } else {
            const codeId = `${messageId}-${index}`
            return (
              <div key={index} className="rounded-lg overflow-hidden border border-border bg-muted/50">
                <div className="flex items-center justify-between px-4 py-2 bg-muted/80 border-b border-border">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                    <span className="text-xs font-medium text-foreground capitalize">{part.language}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setExpandedCode(expandedCode === codeId ? null : codeId)}
                  >
                    <Maximize2 className="h-3 w-3" />
                  </Button>
                </div>
                <div
                  className={cn(
                    "overflow-x-auto bg-zinc-950",
                    expandedCode === codeId ? "max-h-[600px] overflow-y-auto" : "max-h-[400px]",
                  )}
                >
                  <pre className="p-4 text-sm font-mono">
                    <code className="text-zinc-100">{part.content}</code>
                  </pre>
                </div>
              </div>
            )
          }
        })}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {messages.map((message) => {
        const isUser = message.role === "user"
        let textContent = ""

        if (message.parts) {
          textContent = message.parts
            .filter((part: any) => part.type === "text")
            .map((part: any) => part.text)
            .join("")
        } else if (message.content) {
          textContent = message.content
        }

        const isEditing = editingId === message.id

        return (
          <div key={message.id} className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}>
            {!isUser && (
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-muted flex-shrink-0">
                <Image src="/favicon-128x128.png" alt="AR" width={32} height={32} className="object-contain" />
              </div>
            )}
            <div className="flex flex-col gap-2 max-w-[80%]">
              {isUser && isEditing ? (
                <div className="space-y-2 w-full">
                  <Textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="min-h-[100px] w-full resize-none bg-card border-2 border-primary"
                    autoFocus
                  />
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="sm" onClick={handleEditCancel}>
                      Cancel
                    </Button>
                    <Button size="sm" onClick={() => handleEditSend(message.id)} disabled={!editText.trim()}>
                      Send
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {isUser ? (
                    <div className="rounded-2xl px-4 py-3 bg-primary text-primary-foreground">
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{textContent}</p>
                    </div>
                  ) : (
                    <div className="rounded-lg px-4 py-3 bg-card border border-border">
                      {renderContent(textContent, message.id)}
                    </div>
                  )}
                  <div className="flex gap-1 px-2">
                    {isUser ? (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => handleEditStart(message.id, textContent)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => handleCopy(textContent, message.id)}
                        >
                          {copiedId === message.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => handleCopy(textContent, message.id)}
                        >
                          {copiedId === message.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => handleFeedback(message.id, "up")}
                        >
                          <ThumbsUp className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => handleFeedback(message.id, "down")}
                        >
                          <ThumbsDown className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
            {isUser && !isEditing && (
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
