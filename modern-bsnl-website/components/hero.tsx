"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Smartphone, Wifi, Building, Users, Award, MapPin } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] bg-cover bg-center"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
              <Award className="h-4 w-4 mr-2" />
              India's Largest Telecom Network
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Connecting India
                <span className="block text-orange-400">Since 1854</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
                Experience reliable telecommunications services across India with BSNL's extensive network. From mobile
                connectivity to high-speed broadband, we're committed to keeping India connected.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold">
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-900 bg-transparent"
              >
                Find Service Center
                <MapPin className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">11.8Cr+</div>
                <div className="text-sm text-blue-200">Mobile Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">2.4Cr+</div>
                <div className="text-sm text-blue-200">Broadband Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">99.9%</div>
                <div className="text-sm text-blue-200">Network Coverage</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">24/7</div>
                <div className="text-sm text-blue-200">Customer Support</div>
              </div>
            </div>
          </div>

          {/* Service Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-6 text-center">
                  <Smartphone className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                  <h3 className="font-semibold mb-2 text-white">Mobile Services</h3>
                  <p className="text-sm text-blue-100 mb-3">Prepaid & Postpaid plans starting from ₹99</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 bg-transparent"
                  >
                    View Plans
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-6 text-center">
                  <Wifi className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                  <h3 className="font-semibold mb-2 text-white">Broadband & WiFi</h3>
                  <p className="text-sm text-blue-100 mb-3">High-speed internet up to 300 Mbps</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 bg-transparent"
                  >
                    Check Plans
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-6 text-center">
                  <Building className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                  <h3 className="font-semibold mb-2 text-white">Business Solutions</h3>
                  <p className="text-sm text-blue-100 mb-3">Enterprise connectivity & cloud services</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 bg-transparent"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                  <h3 className="font-semibold mb-2 text-white">Customer Support</h3>
                  <p className="text-sm text-blue-100 mb-3">24/7 assistance & online services</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-900 bg-transparent"
                  >
                    Get Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
