import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ActionModal } from "@/components/action-modals"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight, Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                <span className="text-primary-foreground font-heading font-bold text-xl">S</span>
              </div>
              <div>
                <span className="font-heading font-bold text-xl">STEM Hub</span>
                <div className="text-xs text-muted-foreground -mt-1">Future Learning</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering the next generation with cutting-edge STEM education through AI, Robotics, IoT, Coding, and 3D
              Printing.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary">
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg">Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/shop?category=robotics"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Robotics Kits
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=iot"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  IoT Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=ai"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  AI Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=3d-printing"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  3D Printing
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=coding"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Coding Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=arduino"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Arduino Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/workshops"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  STEM Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-robotics-lab"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  AI & Robotics Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/for-schools"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  School Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/for-schools#atl-lab"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  ATL Lab Setup
                </Link>
              </li>
              <li>
                <Link
                  href="/for-schools#tinkerfest"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center group"
                >
                  <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Tinkerfest
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-lg">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2 group">
                <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-muted-foreground">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 group">
                <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-muted-foreground">technora.education@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2 group">
                <MapPin className="w-4 h-4 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-muted-foreground">TechNora,Sikandra, Agra, Bainpur Mustkil, Uttar Pradesh 282007</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Stay Updated</h4>
              <div className="flex space-x-2">
                <Input placeholder="Enter your email" className="text-sm" />
                <Button size="sm" className="gradient-primary hover-scale">
                  <Sparkles className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Get latest updates on courses and workshops</p>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              <p>&copy; 2024 STEM Hub. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <ActionModal
                type="learn-more"
                trigger={
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    About Us
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
