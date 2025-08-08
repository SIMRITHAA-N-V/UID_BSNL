"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Menu, X, Phone, Mail, Globe, ChevronDown } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const navigationItems = [
    { name: "About us", href: "/about", hasDropdown: false },
    {
      name: "Mobile",
      href: "/mobile",
      hasDropdown: true,
      dropdownItems: [
        { name: "Prepaid Plans", href: "/mobile/prepaid" },
        { name: "Postpaid Plans", href: "/mobile/postpaid" },
        { name: "Mobile Recharge", href: "/mobile/recharge" },
        { name: "Value Added Services", href: "/mobile/vas" },
      ],
    },
    {
      name: "Wifi-Landline",
      href: "/wifi-landline",
      hasDropdown: true,
      dropdownItems: [
        { name: "Broadband Plans", href: "/wifi-landline/broadband" },
        { name: "Landline Services", href: "/wifi-landline/landline" },
        { name: "FTTH Services", href: "/wifi-landline/ftth" },
        { name: "WiFi Hotspots", href: "/wifi-landline/wifi" },
      ],
    },
    {
      name: "Business",
      href: "/business",
      hasDropdown: true,
      dropdownItems: [
        { name: "Enterprise Solutions", href: "/business/enterprise" },
        { name: "Leased Lines", href: "/business/leased-lines" },
        { name: "Data Center Services", href: "/business/data-center" },
        { name: "Cloud Services", href: "/business/cloud" },
      ],
    },
    { name: "Tenders", href: "/tenders", hasDropdown: false },
    { name: "Partners with BSNL", href: "/partners", hasDropdown: false },
    { name: "Investors", href: "/investors", hasDropdown: false },
    {
      name: "Get support",
      href: "/support",
      hasDropdown: true,
      dropdownItems: [
        { name: "Customer Care", href: "/support/customer-care" },
        { name: "Register Complaint", href: "/support/complaint" },
        { name: "Track Complaint", href: "/support/track" },
        { name: "Service Centers", href: "/support/centers" },
      ],
    },
    {
      name: "Online services",
      href: "/online-services",
      hasDropdown: true,
      dropdownItems: [
        { name: "Bill Payment", href: "/online-services/bill-payment" },
        { name: "New Connection", href: "/online-services/new-connection" },
        { name: "Plan Change", href: "/online-services/plan-change" },
        { name: "Usage Details", href: "/online-services/usage" },
      ],
    },
    { name: "हिंदी", href: "/hindi", hasDropdown: false },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1">
                <Phone className="h-3 w-3" />
                <span>Customer Care: 1503 | 1800-345-1503</span>
              </div>
              <div className="hidden md:flex items-center space-x-1">
                <Mail className="h-3 w-3" />
                <span>customercare.bsnl@gmail.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden md:inline">🇮🇳 Connecting India Since 1854</span>
              <Button variant="ghost" size="sm" className="text-white hover:text-blue-200 p-1">
                <Globe className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">BSNL</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-blue-900 leading-tight">Bharat Sanchar Nigam Limited</h1>
              <p className="text-sm text-orange-600 font-medium">A Government of India Enterprise</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="ml-1 h-3 w-3" />}
                </Link>

                {item.hasDropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                    {item.dropdownItems?.map((dropdownItem, dropdownIndex) => (
                      <Link
                        key={dropdownIndex}
                        href={dropdownItem.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {dropdownItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search and Mobile Menu */}
          <div className="flex items-center space-x-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search services, plans..."
                className="pl-9 w-64 border-gray-300 focus:border-blue-500"
              />
            </div>

            <Button
              variant="outline"
              size="icon"
              className="lg:hidden bg-transparent"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <div className="pt-4 space-y-2">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input placeholder="Search services..." className="pl-9 w-full border-gray-300" />
              </div>

              {navigationItems.map((item, index) => (
                <div key={index}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-md font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.hasDropdown && item.dropdownItems && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                        <Link
                          key={dropdownIndex}
                          href={dropdownItem.href}
                          className="block px-3 py-1 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
