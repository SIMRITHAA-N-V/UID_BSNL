"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Check, Smartphone, Wifi, Phone, Building } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Smartphone,
      title: "Mobile Services",
      description: "Comprehensive mobile solutions for personal and business use",
      features: ["Prepaid Plans from ₹99", "Postpaid Plans from ₹199", "Unlimited Calling", "High-Speed Data"],
      popular: true,
    },
    {
      icon: Wifi,
      title: "Broadband Internet",
      description: "High-speed fiber optic internet for homes and offices",
      features: ["Speeds up to 1 Gbps", "Unlimited Data", "Free Installation", "24/7 Support"],
      popular: false,
    },
    {
      icon: Phone,
      title: "Landline Services",
      description: "Reliable fixed-line telephone connections",
      features: ["Crystal Clear Voice", "Affordable Rates", "STD/ISD Calling", "Value Added Services"],
      popular: false,
    },
    {
      icon: Building,
      title: "Enterprise Solutions",
      description: "Comprehensive business communication solutions",
      features: ["Dedicated Connectivity", "Cloud Services", "VPN Solutions", "Managed Services"],
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of telecommunication services designed to keep you connected
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-xl transition-shadow group">
              {service.popular && (
                <div className="absolute top-4 right-4 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-medium">
                  Most Popular
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <p className="text-gray-600">{service.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="w-full group-hover:bg-blue-600 transition-colors">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
