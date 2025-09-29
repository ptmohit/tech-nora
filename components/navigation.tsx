"use client"

import { useState } from "react"
import Link from "next/link"
import { useCurrentPath } from "@/hooks/use-pathname"
import { Button } from "@/components/ui/button"
import { CartSidebar } from "@/components/cart-sidebar"
import { ActionModal } from "@/components/action-modals"
import { Menu, X, Phone, Sparkles } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const currentPath = useCurrentPath()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/workshops", label: "STEM Workshops" },
    { href: "/ai-robotics-lab", label: "AI & Robotics Lab" },
    { href: "/for-schools", label: "For Schools" },
    { href: "/contact", label: "Contact" },
  ]

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return currentPath === "/"
    }
    return currentPath.startsWith(href)
  }

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-soft sticky top-0 z-50 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-20 h-25gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              {/* <span className="text-primary-foreground font-heading font-bold text-xl">S</span> */}
              <img src="/logo3.png" alt="STEM Hub Logo" className="w-15 h-18" />
            </div>
            <div>
              <span className="font-heading font-bold text-xl text-foreground">TechNova</span>
              <div className="text-xs text-muted-foreground -mt-1">Future Learning</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-all duration-200 font-medium relative group ${isActiveLink(item.href) ? "text-primary font-semibold" : "text-foreground hover:text-primary"
                  }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-200 ${isActiveLink(item.href) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                ></span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <CartSidebar />
            <ActionModal
              type="book"
              trigger={
                <Button variant="outline" size="sm" className="hover-scale bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Book Free Class
                </Button>
              }
            />
            <ActionModal
              type="get-started"
              trigger={
                <Button size="sm" className="gradient-primary hover-scale shadow-glow">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Get Started
                </Button>
              }
            />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <CartSidebar />
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-sm border-t border-border/40">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 text-foreground hover:text-primary hover:bg-muted/50 rounded-lg transition-all duration-200 ${isActiveLink(item.href) ? "text-primary bg-primary/10 font-semibold" : ""
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 px-3 pt-4">
                <ActionModal
                  type="get-started"
                  trigger={
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      <Phone className="w-4 h-4 mr-2" />
                      Book Free Class
                    </Button>
                  }
                />
                <ActionModal
                  type="get-started"
                  trigger={
                    <Button size="sm" className="gradient-primary w-full">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Get Started
                    </Button>
                  }
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
