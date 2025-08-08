"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Check, Smartphone, Wifi, Phone, Building, Users, Globe } from "lucide-react"

export default function ServicesOverview() {
  const services = [
    {
      icon: Smartphone,
      title: "Mobile Services",
      description: "Comprehensive mobile solutions for every need",
      features: [
        "Prepaid plans starting from ₹99",
        "Postpaid plans with unlimited calling",
        "4G LTE network coverage",
        "Value added services",
      ],
      popular: true,
      color: "from-blue-500 to-blue-600",
      href: "/mobile",
    },
    {
      icon: Wifi,
      title: "Broadband & WiFi",
      description: "High-speed internet for homes and offices",
      features: [
        "Fiber-to-the-Home (FTTH)",
        "Speeds up to 300 Mbps",
        "Unlimited data plans",
        "Free installation & modem",
      ],
      popular: false,
      color: "from-green-500 to-green-600",
      href: "/wifi-landline",
    },
    {
      icon: Phone,
      title: "Landline Services",
      description: "Reliable fixed-line telephone connections",
      features: [
        "Crystal clear voice quality",
        "Affordable STD/ISD rates",
        "Caller ID & call waiting",
        "24/7 connectivity",
      ],
      popular: false,
      color: "from-purple-500 to-purple-600",
      href: "/wifi-landline/landline",
    },
    {
      icon: Building,
      title: "Business Solutions",
      description: "Enterprise-grade communication solutions",
      features: [
        "Dedicated leased lines",
        "Cloud & data center services",
        "VPN & security solutions",
        "24/7 enterprise support",
      ],
      popular: false,
      color: "from-orange-500 to-orange-600",
      href: "/business",
    },
  ]

  const additionalServices = [
    {
      icon: Users,
      title: "Government Services",
      description: "Specialized solutions for government organizations",
      href: "/business/government",
    },
    {
      icon: Globe,
      title: "International Services",
      description: "Global connectivity and roaming services",
      href: "/mobile/international",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover BSNL's comprehensive range of telecommunication services designed to connect India
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="relative overflow-hidden hover:shadow-xl transition-all duration-300 group border-0 shadow-lg"
            >
              {service.popular && (
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
                  Most Popular
                </div>
              )}

              <CardHeader className="pb-4 relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                ></div>
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10`}
                >
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold relative z-10">{service.title}</CardTitle>
                <p className="text-gray-600 relative z-10">{service.description}</p>
              </CardHeader>

              <CardContent className="pt-0 relative z-10">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full group-hover:bg-blue-600 transition-colors">
                  Explore Plans
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {additionalServices.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need Help Choosing the Right Service?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our customer service experts are here to help you find the perfect BSNL service for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Phone className="h-5 w-5 mr-2" />
              Call 1503
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Visit Service Center
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
