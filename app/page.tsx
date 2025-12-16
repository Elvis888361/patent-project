import { Chat } from "@/components/chat"
import { AdBanner } from "@/components/ad-banner"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="sticky top-0 z-50 bg-background">
        <Header />
        <AdBanner position="top" />
      </div>
      <main className="flex-1 flex flex-col">
        <Chat />
      </main>
    </div>
  )
}
