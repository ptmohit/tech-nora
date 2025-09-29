"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Users, Award, CheckCircle, Star, MapPin, Phone, Mail } from "lucide-react"

const workshopTypes = [
  {
    "id": "3-day",
    "title": "3-Day STEM Workshop",
    "duration": "3 Days",
    "price": "₹5,400",
    "originalPrice": "₹7,500",
    "description": "Hands-on workshop introducing students to AI, Robotics, and IoT with real projects.",
    "features": [
      "AI & Machine Learning Basics",
      "Robot Building & Programming",
      "IoT Device Creation",
      "Take-home DIY Kit",
      "Certificate of Completion",
      "Final Day Project Showcase"
    ],
    "maxStudents": 25,
    "ageGroup": "12-18 years",
    "badge": "Popular"
  },
  {
    "id": "5-day",
    "title": "5-Day STEM Workshop",
    "duration": "5 Days",
    "price": "₹9,000",
    "originalPrice": "₹12,500",
    "description": "Comprehensive program covering advanced robotics, AI projects, and IoT applications.",
    "features": [
      "Advanced AI Programming",
      "Autonomous Robot Development",
      "Smart Home IoT Systems",
      "3D Design & Printing",
      "Team Project Competition",
      "Expert Interaction Session",
      "Premium DIY Kit",
      "Certificate & Digital Portfolio"
    ],
    "maxStudents": 20,
    "ageGroup": "14-18 years",
    "badge": "Best Value"
  },
  {
    "id": "demo",
    "title": "Demo Workshop",
    "duration": "2 Hours",
    "price": "Free",
    "originalPrice": "",
    "description": "Engaging demo session giving students a taste of AI, Robotics, and IoT.",
    "features": [
      "STEM Concept Introduction",
      "Live Robotics Demonstration",
      "Mini Robot Building Activity",
      "Q&A with Trainers",
      "Workshop Roadmap & Guidance"
    ],
    "maxStudents": 50,
    "ageGroup": "10+ years",
    "badge": "Free"
  }
]

  
const galleryImages = [
  { src: "/aa.png", alt: "Certificate Distribution " },
  { src: "/ab.png", alt: "Final Project Showcase / Competition" },
  { src: "/ac.png", alt: "Trainer Explaining Concept on Board/Screen" },
  { src: "/ad.png", alt: "Group Photo of Students with DIY Kits" },
  { src: "/ae.png", alt: "3D Printing Activity" },
  { src: "/af.png", alt: "IoT Project in Action" },
  { src: "/ag.png", alt: "AI/ML Demonstration on Screen" },
  { src: "/ah.png", alt: "Students Building Robots Together" },
]

const testimonials = [
  {
    name: "Emily Rodriguez",
    role: "Student, Grade 9",
    content: "The 5-day workshop was incredible! I built my first autonomous robot and learned so much about AI.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=ER",
  },
  {
    name: "James Wilson",
    role: "Parent",
    content: "My daughter came home excited every day. The instructors were amazing and the projects were engaging.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=JW",
  },
  {
    name: "Dr. Sarah Chen",
    role: "School Principal",
    content:
      "We organized a workshop for our students. The quality of instruction and materials exceeded expectations.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=SC",
  },
]

export default function WorkshopsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    state: "",
    students: "",
    workshop: "",
    message: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent/20 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-secondary text-secondary-foreground">🎯 Hands-on Learning Experience</Badge>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
                  STEM
                  <span className="text-primary"> Workshops</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Immersive workshops that bring AI, Robotics, IoT, and 3D Printing to life. Learn by building real
                  projects with expert guidance.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gradient-primary hover-scale shadow-glow">
                  Book Workshop Now
                </Button>
                <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                  Download Brochure
                </Button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>5000+ Students Trained</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>Expert Instructors</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/aaa.png?height=500&width=600&text=STEM+Workshop+Hero"
                alt="STEM Workshop - Students learning robotics and AI"
                className="w-full h-auto rounded-2xl shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Choose Your Workshop</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              From quick demos to comprehensive programs, find the perfect workshop for your learning goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshopTypes.map((workshop) => (
              <Card key={workshop.id} className="hover-scale shadow-soft border-0 overflow-hidden relative">
                {workshop.badge && (
                  <Badge className="absolute top-4 right-4 z-10 bg-secondary text-secondary-foreground">
                    {workshop.badge}
                  </Badge>
                )}

                <CardHeader className="pb-4">
                  <CardTitle className="font-heading text-xl">{workshop.title}</CardTitle>
                  <CardDescription className="text-base">{workshop.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {workshop.price === "Free" ? (
                          <span className="text-3xl font-bold text-primary">Free</span>
                        ) : (
                          <>
                            <span className="text-3xl font-bold text-primary">{workshop.price}</span>
                            {workshop.originalPrice && (
                              <span className="text-lg text-muted-foreground line-through">
                                {workshop.originalPrice}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{workshop.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-primary" />
                      <span>Max {workshop.maxStudents}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{workshop.ageGroup}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-semibold">What's Included:</h4>
                    <ul className="space-y-2">
                      {workshop.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full gradient-primary">
                    {workshop.price === "Free" ? "Register Free" : "Book Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Workshop Gallery</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              See our students in action, building amazing projects and learning cutting-edge technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative overflow-hidden rounded-xl hover-scale">
                <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Workshop Inquiry</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Ready to join our STEM workshop? Fill out the form below and we'll get back to you soon.
            </p>
          </div>

          <Card className="shadow-soft border-0">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="school">School/Institution</Label>
                    <Input
                      id="school"
                      value={formData.school}
                      onChange={(e) => handleInputChange("school", e.target.value)}
                      placeholder="Enter school name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select onValueChange={(value) => handleInputChange("state", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="gujarat">Gujarat</SelectItem>
                        <SelectItem value="rajasthan">Rajasthan</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="students">Number of Students</Label>
                    <Input
                      id="students"
                      type="number"
                      value={formData.students}
                      onChange={(e) => handleInputChange("students", e.target.value)}
                      placeholder="Expected number of participants"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workshop">Preferred Workshop *</Label>
                  <Select onValueChange={(value) => handleInputChange("workshop", value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select workshop type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3-day">3-Day STEM Workshop</SelectItem>
                      <SelectItem value="5-day">5-Day STEM Workshop</SelectItem>
                      <SelectItem value="demo">Demo Workshop</SelectItem>
                      <SelectItem value="custom">Custom Workshop</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Any specific requirements or questions?"
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gradient-primary">
                  Submit Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">What Participants Say</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Hear from students, parents, and educators who have experienced our workshops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-soft border-0">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground text-pretty">"{testimonial.content}"</p>
                    <div className="flex items-center space-x-3">
                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-sm">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Get in Touch</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Have questions? We're here to help you choose the right workshop.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover-scale shadow-soft border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Call Us</h3>
                <p className="text-muted-foreground">+91 9639686891</p>
                <p className="text-sm text-muted-foreground">Mon-Sat, 9AM-6PM</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Email Us</h3>
                <p className="text-muted-foreground">sophiatech.education@gmail.com</p>
                <p className="text-sm text-muted-foreground">Quick response guaranteed</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Visit Us</h3>
                <p className="text-muted-foreground">Tehra, Agra Uttar Pradesh 283124</p>
                <p className="text-sm text-muted-foreground">Tech City, TC 12345</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
