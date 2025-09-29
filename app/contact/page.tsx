"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 9639686891"],
      description: "Mon-Sat, 9AM-6PM",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["technora.education@gmail.com", "sophiatech.education@gmail.com"],
      description: "24/7 Support Available",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["Tehra, Uttar Pradesh 283124"],
      description: "Remote work",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Office Hours",
      details: ["Monday - Friday: 9AM - 6PM", "Saturday: 10AM - 4PM"],
      description: "Sunday: Closed",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent/20 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
                Get in
                <span className="text-primary"> Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
                Have questions about our STEM programs? Need help choosing the right course? We're here to help you on
                your learning journey.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-primary hover-scale shadow-glow">
                <MessageSquare className="w-5 h-5 mr-2" />
                Start Live Chat
              </Button>
              <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                Schedule Call
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover-scale shadow-soft border-0">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">{info.icon}</div>
                  </div>
                  <CardTitle className="font-heading">{info.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-foreground font-medium">
                        {detail}
                      </p>
                    ))}
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="space-y-4 mb-8">
                <h2 className="text-3xl font-heading font-bold">Send us a Message</h2>
                <p className="text-muted-foreground text-pretty">
                  Fill out the form below and we'll get back to you within 24 hours.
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
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Select onValueChange={(value) => handleInputChange("subject", value)} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="courses">Course Information</SelectItem>
                            <SelectItem value="workshops">Workshop Booking</SelectItem>
                            <SelectItem value="lab-setup">Lab Setup</SelectItem>
                            <SelectItem value="partnership">Partnership</SelectItem>
                            <SelectItem value="support">Technical Support</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder="Tell us how we can help you..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full gradient-primary">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div>
              <div className="space-y-4 mb-8">
                <h2 className="text-3xl font-heading font-bold">Visit Our Campus</h2>
                <p className="text-muted-foreground text-pretty">
                  Come see our state-of-the-art facilities and meet our expert instructors.
                </p>
              </div>

              <Card className="shadow-soft border-0 overflow-hidden">
                <div className="h-96 bg-muted/50 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <MapPin className="w-16 h-16 text-primary mx-auto" />
                    <div>
                      <h3 className="font-heading font-semibold text-lg">Interactive Map</h3>
                      <p className="text-muted-foreground">Google Maps integration would be implemented here</p>
                      <p className="text-sm text-muted-foreground mt-2">Tehra, Uttar Pradesh 283124</p>
                    </div>
                    <Button variant="outline">Get Directions</Button>
                  </div>
                </div>
              </Card>

              {/* Additional Contact Options */}
              <div className="mt-8 space-y-4">
                <h3 className="text-xl font-heading font-semibold">Other Ways to Reach Us</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="hover-scale shadow-soft border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">WhatsApp</p>
                          <p className="text-sm text-muted-foreground">+91 9639686891</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-scale shadow-soft border-0">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium">Live Chat</p>
                          <p className="text-sm text-muted-foreground">Available 24/7</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
<section className="py-16">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center space-y-4 mb-12">
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Frequently Asked Questions</h2>
      <p className="text-xl text-muted-foreground text-pretty">
        Quick answers to common questions about Technora workshops and STEM programs.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">What age groups can join Technora workshops?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Our programs are designed for students aged <strong>10–18 years</strong>. 
            We divide activities into beginner, intermediate, and advanced levels so every student learns comfortably.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Do students receive certificates?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Yes. Every participant receives a <strong>Technora Certificate of Completion</strong>, 
            which highlights their skills in AI, Robotics, and IoT. For long-term programs, we also provide a <strong>portfolio of projects</strong>.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Can schools or parents customize the curriculum?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Absolutely. We offer flexibility to schools and parents. 
            Our workshops can be tailored based on <strong>grade level, available time, or specific focus areas</strong> 
            like AI, IoT, or Robotics competitions.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">What kind of support do you provide?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We provide <strong>end-to-end support</strong> including trainer sessions, teacher training, 
            access to DIY kits, technical assistance during projects, and regular curriculum updates aligned with 
            <strong>NEP 2020, CBSE, and ICSE guidelines</strong>.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">Do students need prior coding or robotics knowledge?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            No prior knowledge is required. Our programs start from <strong>basic concepts</strong> and gradually 
            move towards advanced topics. Every student learns at their own pace.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-soft border-0">
        <CardHeader>
          <CardTitle className="font-heading text-lg">What is included in the workshop fee?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            The fee covers <strong>trainers, learning materials, hands-on activities, demo kits</strong> used during sessions, 
            and a certificate. In extended workshops, students may also get <strong>take-home DIY kits</strong>.
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>

<Footer />
</div>
)
  
}
