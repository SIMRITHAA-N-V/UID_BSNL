import Header from "@/components/header"
import Hero from "@/components/hero"
import QuickServices from "@/components/quick-services"
import ServicesOverview from "@/components/services-overview"
import NewsAndUpdates from "@/components/news-updates"
import ImportantLinks from "@/components/important-links"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <QuickServices />
        <ServicesOverview />
        <NewsAndUpdates />
        <ImportantLinks />
      </main>
      <Footer />
    </div>
  )
}
