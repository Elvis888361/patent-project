import type { NextRequest } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "http://rezamind.zap2.org:8000"
const API_KEY = process.env.API_KEY || ""

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages)) {
      return new Response("Invalid request body", { status: 400 })
    }

    // Forward request to FastAPI backend
    const response = await fetch(`${BACKEND_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ messages }),
    })

    if (!response.ok) {
      console.error("[askreza] Backend error:", response.status, response.statusText)
      return new Response("Backend error", { status: response.status })
    }

    // Stream the response back to the client
    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader()
        if (!reader) {
          controller.close()
          return
        }

        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            controller.enqueue(value)
          }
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
    return new Response("Internal server error", { status: 500 })
  }
}
