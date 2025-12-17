"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useChat } from "@ai-sdk/react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { MessageList } from "@/components/message-list"
import { AdBanner } from "@/components/ad-banner"
import { Loader2, Send, Paperclip, X } from "lucide-react"
import { useEffect } from "react"

export interface ChatProps {
  id: string
  initialMessages: Array<any>
}

export function Chat({ id, initialMessages }: ChatProps) {
  const [input, setInput] = useState("")
  const [cooldownRemaining, setCooldownRemaining] = useState(0)
  const [attachments, setAttachments] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, setMessages } = useChat({
    id,
    initialMessages,
    api: "/api/chat",
  })

  useEffect(() => {
    if (cooldownRemaining > 0) {
      const timer = setTimeout(() => {
        setCooldownRemaining(cooldownRemaining - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [cooldownRemaining])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachments(Array.from(e.target.files))
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim() || status === "in_progress" || cooldownRemaining > 0) return

    if (attachments.length > 0) {
      console.log("[askreza] Attachments:", attachments)
    }

    sendMessage({ text: input.trim() })
    setInput("")
    setAttachments([])
    setCooldownRemaining(5)
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt)
    const fakeEvent = {
      preventDefault: () => {},
    } as React.FormEvent
    setTimeout(() => {
      if (cooldownRemaining === 0 && status !== "in_progress") {
        sendMessage({ text: prompt })
        setInput("")
        setCooldownRemaining(5)
      }
    }, 100)
  }

  const handleEditMessage = (messageId: string, newText: string) => {
    const messageIndex = messages.findIndex((m) => m.id === messageId)
    if (messageIndex === -1) return

    // Remove the edited message and all messages after it
    const updatedMessages = messages.slice(0, messageIndex)
    setMessages(updatedMessages)

    // Send the edited message
    sendMessage({ text: newText })
    setCooldownRemaining(5)
  }

  const isLoading = status === "in_progress"

  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-border bg-card">
        <AdBanner position="top" />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 md:px-6 py-4 md:py-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-foreground">Hello there!</h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-md mb-8">How can I help you today?</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 w-full max-w-2xl mt-6">
                <Button
                  variant="outline"
                  className="h-auto min-h-[60px] sm:min-h-[70px] py-3 sm:py-4 px-4 sm:px-6 text-left justify-start hover:bg-muted/50 transition-colors bg-transparent overflow-hidden"
                  onClick={() => handleSuggestedPrompt("What is a utility patent?")}
                >
                  <span className="text-xs sm:text-sm break-words line-clamp-3">What is a utility patent?</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto min-h-[60px] sm:min-h-[70px] py-3 sm:py-4 px-4 sm:px-6 text-left justify-start hover:bg-muted/50 transition-colors bg-transparent overflow-hidden"
                  onClick={() => handleSuggestedPrompt("How do I file a provisional patent application?")}
                >
                  <span className="text-xs sm:text-sm break-words line-clamp-3">
                    How do I file a provisional patent application?
                  </span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto min-h-[60px] sm:min-h-[70px] py-3 sm:py-4 px-4 sm:px-6 text-left justify-start hover:bg-muted/50 transition-colors bg-transparent overflow-hidden"
                  onClick={() => handleSuggestedPrompt("What is the difference between a patent and trademark?")}
                >
                  <span className="text-xs sm:text-sm break-words line-clamp-3">
                    What is the difference between a patent and trademark?
                  </span>
                </Button>
                <Button
                  variant="outline"
                  className="h-auto min-h-[60px] sm:min-h-[70px] py-3 sm:py-4 px-4 sm:px-6 text-left justify-start hover:bg-muted/50 transition-colors bg-transparent overflow-hidden"
                  onClick={() => handleSuggestedPrompt("How long does patent protection last?")}
                >
                  <span className="text-xs sm:text-sm break-words line-clamp-3">
                    How long does patent protection last?
                  </span>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <MessageList messages={messages} onEdit={handleEditMessage} />
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      <div className="border-t border-border bg-card">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 md:px-6 py-3 md:py-4">
          <form onSubmit={handleSubmit}>
            {cooldownRemaining > 0 && (
              <div className="mb-2 text-xs sm:text-sm text-muted-foreground text-center">
                Please wait {cooldownRemaining} second{cooldownRemaining !== 1 ? "s" : ""}...
              </div>
            )}
            {attachments.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-2">
                {attachments.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-muted rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm"
                  >
                    <Paperclip className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    <span className="text-foreground truncate max-w-[150px] sm:max-w-none">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-1.5 sm:gap-2 items-end">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="h-10 w-10 sm:h-[52px] sm:w-[52px] text-muted-foreground hover:text-foreground flex-shrink-0"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading || cooldownRemaining > 0}
              >
                <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Send a message..."
                className="min-h-[40px] sm:min-h-[52px] max-h-[200px] resize-none text-sm sm:text-base"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                disabled={isLoading || cooldownRemaining > 0}
              />
              <Button
                type="submit"
                size="icon"
                className="h-10 w-10 sm:h-[52px] sm:w-[52px] flex-shrink-0"
                disabled={!input.trim() || isLoading || cooldownRemaining > 0}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </Button>
            </div>
            <p className="text-[10px] sm:text-xs text-muted-foreground text-center mt-2 sm:mt-3">
              AI can make mistakes.{" "}
              <a
                href="https://askreza.ai/terms.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Terms
              </a>
              {" · "}
              <a
                href="https://askreza.ai/privacy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Privacy
              </a>
              {" · "}
              <a
                href="https://askreza.ai/cookies.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                Cookies
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
