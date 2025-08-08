"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  CreditCard,
  Smartphone,
  FileText,
  Headphones,
  MapPin,
  Wifi,
  UserPlus,
  Settings,
  Search,
  Phone,
} from "lucide-react"

export default function QuickServices() {
  const quickServices = [
    {
      icon: CreditCard,
      title: "Pay Bill",
      description: "Pay your bills online",
      color: "bg-green-500",
      href: "/online-services/bill-payment",
    },
    {
      icon: Smartphone,
      title: "Mobile Recharge",
      description: "Instant recharge",
      color: "bg-blue-500",
      href: "/mobile/recharge",
    },
    {
      icon: UserPlus,
      title: "New Connection",
      description: "Apply for new service",
      color: "bg-purple-500",
      href: "/online-services/new-connection",
    },
    {
      icon: FileText,
      title: "View Bills",
      description: "Download & view bills",
      color: "bg-indigo-500",
      href: "/online-services/usage",
    },
    {
      icon: Headphones,
      title: "Customer Care",
      description: "Get instant support",
      color: "bg-orange-500",
      href: "/support/customer-care",
    },
    {
      icon: Settings,
      title: "Manage Services",
      description: "Plan change & more",
      color: "bg-teal-500",
      href: "/online-services/plan-change",
    },
    {
      icon: MapPin,
      title: "Find Store",
      description: "Locate service centers",
      color: "bg-red-500",
      href: "/support/centers",
    },
    {
      icon: Search,
      title: "Track Complaint",
      description: "Check complaint status",
      color: "bg-yellow-500",
      href: "/support/track",
    },
    {
      icon: Wifi,
      title: "Check Coverage",
      description: "Network availability",
      color: "bg-cyan-500",
      href: "/wifi-landline/coverage",
    },
    {
      icon: Phone,
      title: "Landline Services",
      description: "Fixed line services",
      color: "bg-pink-500",
      href: "/wifi-landline/landline",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access your most-used BSNL services instantly. No login required for basic services.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {quickServices.map((service, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-0 shadow-md"
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm">{service.title}</h3>
                <p className="text-xs text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Services */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Emergency Services</h3>
            <p className="text-red-700 mb-4">For urgent service issues or emergencies</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-100 bg-transparent">
                <Phone className="h-4 w-4 mr-2" />
                Call 1503 (Toll Free)
              </Button>
              <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-100 bg-transparent">
                <Headphones className="h-4 w-4 mr-2" />
                Emergency Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
