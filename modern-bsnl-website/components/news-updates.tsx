"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight, Bell, TrendingUp } from "lucide-react"

export default function NewsUpdates() {
  const news = [
    {
      title: "BSNL Launches 4G Services in Rural Areas",
      excerpt: "Expanding digital connectivity to remote villages across India with new 4G tower installations.",
      date: "2024-01-15",
      category: "Network Expansion",
      featured: true,
      urgent: false,
    },
    {
      title: "New Affordable Broadband Plans Announced",
      excerpt: "Introducing budget-friendly FTTH plans starting from ₹399 per month with unlimited data.",
      date: "2024-01-12",
      category: "Plans & Offers",
      featured: false,
      urgent: false,
    },
    {
      title: "Service Maintenance Notice - Delhi Circle",
      excerpt: "Scheduled maintenance on 20th January from 2 AM to 6 AM. Services may be temporarily affected.",
      date: "2024-01-18",
      category: "Service Notice",
      featured: false,
      urgent: true,
    },
    {
      title: "BSNL Partners with Digital India Initiative",
      excerpt: "Strengthening commitment to digital transformation with new government partnerships.",
      date: "2024-01-10",
      category: "Partnerships",
      featured: false,
      urgent: false,
    },
    {
      title: "Customer Service Centers Upgraded",
      excerpt: "Enhanced customer experience with modernized service centers and digital facilities.",
      date: "2024-01-08",
      category: "Customer Service",
      featured: false,
      urgent: false,
    },
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Network Expansion":
        return "bg-green-100 text-green-800"
      case "Plans & Offers":
        return "bg-blue-100 text-blue-800"
      case "Service Notice":
        return "bg-red-100 text-red-800"
      case "Partnerships":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Updates</h2>
          <p className="text-xl text-gray-600">Stay informed about BSNL's latest developments and service updates</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Featured Article */}
            <div className="lg:col-span-2">
              {news
                .filter((item) => item.featured)
                .map((article, index) => (
                  <Card
                    key={index}
                    className="h-full hover:shadow-xl transition-shadow border-0 shadow-lg overflow-hidden"
                  >
                    <div className="h-48 bg-gradient-to-r from-blue-500 to-blue-600 relative">
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute bottom-4 left-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(article.category)}`}
                        >
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(article.date).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </div>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                      </div>
                      <CardTitle className="text-2xl">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                      <Button>
                        Read Full Article
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>

            {/* News List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Recent Updates</h3>
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4 mr-2" />
                  Subscribe
                </Button>
              </div>

              {news
                .filter((item) => !item.featured)
                .map((article, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow border-0 shadow-md">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getCategoryColor(article.category)}`}
                        >
                          {article.category}
                        </span>
                        {article.urgent && (
                          <span className="inline-block px-2 py-1 rounded bg-red-500 text-white text-xs font-semibold">
                            URGENT
                          </span>
                        )}
                      </div>
                      <h4 className="font-semibold mb-2 line-clamp-2 text-gray-900">{article.title}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-gray-500">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(article.date).toLocaleDateString("en-IN")}
                        </div>
                        <Button variant="ghost" size="sm" className="p-0 h-auto text-blue-600 hover:text-blue-800">
                          Read More
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

              <Button variant="outline" className="w-full bg-white">
                View All News & Updates
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
