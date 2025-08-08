"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin, Globe } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">BSNL</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Bharat Sanchar Nigam Limited</h3>
                <p className="text-sm text-orange-400">A Government of India Enterprise</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's largest telecommunications company, connecting the nation since 1854. Providing comprehensive
              telecom services across urban and rural India with commitment to digital transformation and customer
              satisfaction.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-blue-600">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-blue-600">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-red-600">
                <Youtube className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-pink-600">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/mobile" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Mobile Services
                </Link>
              </li>
              <li>
                <Link href="/wifi-landline" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Broadband & WiFi
                </Link>
              </li>
              <li>
                <Link
                  href="/wifi-landline/landline"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Landline Services
                </Link>
              </li>
              <li>
                <Link href="/business" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Business Solutions
                </Link>
              </li>
              <li>
                <Link href="/online-services" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Online Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/support/customer-care"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Customer Care
                </Link>
              </li>
              <li>
                <Link href="/support/complaint" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Register Complaint
                </Link>
              </li>
              <li>
                <Link href="/support/track" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Track Complaint
                </Link>
              </li>
              <li>
                <Link href="/support/centers" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Service Centers
                </Link>
              </li>
              <li>
                <Link href="/support/faq" className="text-gray-400 hover:text-white text-sm transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">
                  About BSNL
                </Link>
              </li>
              <li>
                <Link href="/investors" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="/tenders" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Tenders
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Contact Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-medium">Customer Care</div>
                  <div className="text-sm text-gray-400">1503 (Toll Free) | 1800-345-1503</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <div>
                  <div className="text-sm font-medium">Email Support</div>
                  <div className="text-sm text-gray-400">customercare.bsnl@gmail.com</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                <div>
                  <div className="text-sm font-medium">Corporate Office</div>
                  <div className="text-sm text-gray-400">
                    Bharat Sanchar Bhawan, Janpath
                    <br />
                    New Delhi - 110001, India
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">Newsletter Subscription</h4>
            <p className="text-sm text-gray-400 mb-4">
              Stay updated with latest offers, news, and service updates from BSNL
            </p>
            <div className="flex space-x-2">
              <Input
                placeholder="Enter your email address"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500"
              />
              <Button className="bg-orange-500 hover:bg-orange-600">Subscribe</Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              By subscribing, you agree to receive promotional emails from BSNL
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-gray-400">
            © 2024 Bharat Sanchar Nigam Limited. All rights reserved. | A Government of India Enterprise
          </div>
          <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
              Accessibility
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Government Links */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <div className="flex flex-wrap justify-center space-x-6 text-xs text-gray-500">
            <Link href="https://digitalindia.gov.in" className="hover:text-white transition-colors flex items-center">
              <Globe className="h-3 w-3 mr-1" />
              Digital India
            </Link>
            <Link href="https://makeinindia.com" className="hover:text-white transition-colors flex items-center">
              <Globe className="h-3 w-3 mr-1" />
              Make in India
            </Link>
            <Link href="https://india.gov.in" className="hover:text-white transition-colors flex items-center">
              <Globe className="h-3 w-3 mr-1" />
              India.gov.in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
