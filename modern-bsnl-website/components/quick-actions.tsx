"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, FileText, Headphones, MapPin, Smartphone, Wifi } from "lucide-react"

export default function QuickActions() {
  const actions = [
    {
      icon: CreditCard,
      title: "Pay Bill",
      description: "Quick bill payment",
      color: "bg-green-500",
    },
    {
      icon: Smartphone,
      title: "Recharge",
      description: "Mobile recharge",
      color: "bg-blue-500",
    },
    {
      icon: FileText,
      title: "View Bills",
      description: "Download bills",
      color: "bg-purple-500",
    },
    {
      icon: Headphones,
      title: "Support",
      description: "Get help",
      color: "bg-orange-500",
    },
    {
      icon: MapPin,
      title: "Find Store",
      description: "Locate nearest store",
      color: "bg-red-500",
    },
    {
      icon: Wifi,
      title: "Check Coverage",
      description: "Network availability",
      color: "bg-teal-500",
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <p className="text-lg text-gray-600">Access your most-used services instantly</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {actions.map((action, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <action.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
