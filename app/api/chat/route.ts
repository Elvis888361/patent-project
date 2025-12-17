import type { NextRequest } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "http://rezamind.zap2.org:8000"
const API_KEY = process.env.API_KEY || ""

export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages)) {
      return new Response("Invalid request body", { status: 400 })
    }

    const backendMessages = messages.map((msg: any) => {
      // Handle UIMessage format with parts array
      if (msg.parts) {
        const textParts = msg.parts
          .filter((part: any) => part.type === "text")
          .map((part: any) => part.text)
          .join("")
        return {
          role: msg.role,
          content: textParts,
        }
      }
      // Handle simple message format
      return {
        role: msg.role,
        content: msg.content || "",
      }
    })

    console.log("[askreza] Forwarding to backend:", `${BACKEND_URL}/chat`)

    // Forward request to FastAPI backend
    const response = await fetch(`${BACKEND_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ messages: backendMessages }),
      signal: req.signal,
    })

    if (!response.ok) {
      console.error("[askreza] Backend error:", response.status, response.statusText)
      return new Response(JSON.stringify({ error: "Backend error" }), {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      })
    }

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader()
        const decoder = new TextDecoder()

        if (!reader) {
          controller.close()
          return
        }

        try {
          let buffer = ""

          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split("\n")
            buffer = lines.pop() || ""

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6).trim()
                if (data === "[DONE]") {
                  // Send AI SDK v5 finish message
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "finish" })}\n\n`))
                  continue
                }

                try {
                  const parsed = JSON.parse(data)
                  if (parsed.content) {
                    // Convert to AI SDK v5 text delta format
                    const aiSdkMessage = {
                      type: "text-delta",
                      textDelta: parsed.content,
                    }
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify(aiSdkMessage)}\n\n`))
                  }
                } catch (e) {
                  console.error("[askreza] Parse error:", e)
                }
              }
            }
          }

          // Process remaining buffer
          if (buffer.trim()) {
            if (buffer.startsWith("data: ")) {
              const data = buffer.slice(6).trim()
              if (data !== "[DONE]") {
                try {
                  const parsed = JSON.parse(data)
                  if (parsed.content) {
                    const aiSdkMessage = {
                      type: "text-delta",
                      textDelta: parsed.content,
                    }
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify(aiSdkMessage)}\n\n`))
                  }
                } catch (e) {
                  console.error("[askreza] Parse error:", e)
                }
              }
            }
          }

          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "finish" })}\n\n`))
        } catch (error) {
          console.error("[askreza] Streaming error:", error)
          controller.error(error)
        } finally {
          controller.close()
        }
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    })
  } catch (error) {
    console.error("[askreza] API route error:", error)
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
