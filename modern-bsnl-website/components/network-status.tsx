"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, Clock, MapPin } from "lucide-react"

export default function NetworkStatus() {
  const networkStatus = [
    {
      location: "Delhi NCR",
      status: "operational",
      uptime: "99.9%",
      lastUpdate: "2 mins ago",
    },
    {
      location: "Mumbai",
      status: "operational",
      uptime: "99.8%",
      lastUpdate: "5 mins ago",
    },
    {
      location: "Bangalore",
      status: "maintenance",
      uptime: "98.5%",
      lastUpdate: "15 mins ago",
    },
    {
      location: "Chennai",
      status: "operational",
      uptime: "99.7%",
      lastUpdate: "3 mins ago",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "maintenance":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-100 text-green-800">Operational</Badge>
      case "maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800">Maintenance</Badge>
      default:
        return <Badge className="bg-red-100 text-red-800">Issues</Badge>
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Network Status</h2>
          <p className="text-xl text-gray-600">Real-time network performance across major cities</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {networkStatus.map((network, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center text-lg">
                      <MapPin className="h-4 w-4 mr-2" />
                      {network.location}
                    </CardTitle>
                    {getStatusBadge(network.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Network Uptime</span>
                    <span className="font-semibold">{network.uptime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Last Updated</span>
                    <span className="text-sm flex items-center">
                      {getStatusIcon(network.status)}
                      <span className="ml-1">{network.lastUpdate}</span>
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg">
              <MapPin className="h-4 w-4 mr-2" />
              Check Coverage in Your Area
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
