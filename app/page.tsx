import { Chat } from "@/components/chat"
import { AdBanner } from "@/components/ad-banner"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <AdBanner position="top" />
      <main className="flex-1 flex flex-col">
        <Chat />
      </main>
      <AdBanner position="bottom" />
    </div>
  )
}
