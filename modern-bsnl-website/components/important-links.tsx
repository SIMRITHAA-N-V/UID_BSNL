"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Users, Building, Award, Briefcase, Phone, ExternalLink, Download, Globe, Shield } from "lucide-react"

export default function ImportantLinks() {
  const linkCategories = [
    {
      title: "For Customers",
      icon: Users,
      color: "bg-blue-500",
      links: [
        { name: "Tariff Plans", href: "/plans", icon: FileText },
        { name: "Service Centers", href: "/support/centers", icon: Building },
        { name: "Customer Charter", href: "/customer-charter", icon: Award },
        { name: "Complaint Portal", href: "/support/complaint", icon: Phone },
      ],
    },
    {
      title: "Business & Tenders",
      icon: Briefcase,
      color: "bg-green-500",
      links: [
        { name: "Current Tenders", href: "/tenders", icon: FileText },
        { name: "Vendor Registration", href: "/tenders/vendor", icon: Users },
        { name: "Business Solutions", href: "/business", icon: Building },
        { name: "Partner with BSNL", href: "/partners", icon: Award },
      ],
    },
    {
      title: "Corporate Info",
      icon: Building,
      color: "bg-purple-500",
      links: [
        { name: "About BSNL", href: "/about", icon: Globe },
        { name: "Investor Relations", href: "/investors", icon: Briefcase },
        { name: "Annual Reports", href: "/investors/reports", icon: Download },
        { name: "Corporate Governance", href: "/about/governance", icon: Shield },
      ],
    },
  ]

  const quickDownloads = [
    { name: "Mobile App (Android)", href: "/app/android", size: "15 MB" },
    { name: "Mobile App (iOS)", href: "/app/ios", size: "18 MB" },
    { name: "Tariff Schedule", href: "/downloads/tariff", size: "2.5 MB" },
    { name: "Service Guide", href: "/downloads/guide", size: "5.2 MB" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Important Links & Resources</h2>
          <p className="text-xl text-gray-600">Quick access to essential BSNL information and services</p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Categories */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {linkCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-0 shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.links.map((link, linkIndex) => (
                      <Button
                        key={linkIndex}
                        variant="ghost"
                        className="w-full justify-start text-left hover:bg-gray-50"
                        asChild
                      >
                        <a href={link.href} className="flex items-center">
                          <link.icon className="h-4 w-4 mr-3 text-gray-500" />
                          <span>{link.name}</span>
                          <ExternalLink className="h-3 w-3 ml-auto text-gray-400" />
                        </a>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Downloads */}
          <Card className="mb-12 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Download className="h-5 w-5 mr-2" />
                Quick Downloads
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickDownloads.map((download, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-blue-50 hover:border-blue-300 bg-transparent"
                  >
                    <Download className="h-6 w-6 text-blue-600" />
                    <div className="text-center">
                      <div className="font-medium text-sm">{download.name}</div>
                      <div className="text-xs text-gray-500">{download.size}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-red-800 mb-4">Emergency & Important Contacts</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
                  <div className="font-semibold text-red-800">Customer Care</div>
                  <div className="text-red-700">1503 (Toll Free)</div>
                </div>
                <div className="text-center">
                  <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
                  <div className="font-semibold text-red-800">Fault Reporting</div>
                  <div className="text-red-700">1500 (Toll Free)</div>
                </div>
                <div className="text-center">
                  <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
                  <div className="font-semibold text-red-800">Directory Enquiry</div>
                  <div className="text-red-700">197</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
