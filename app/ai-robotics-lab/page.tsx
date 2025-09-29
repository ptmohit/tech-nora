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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Bot,
  Cpu,
  Wifi,
  Code,
  Printer,
  GraduationCap,
  Users,
  Award,
  CheckCircle,
  Star,
  Target,
  BookOpen,
  Trophy,
} from "lucide-react"

const labPackages = [
  {
    id: "basic",
    name: "Basic Lab Package",
    price: "₹2,50,000",
    duration: "Setup + 6 months support",
    students: "Up to 30 students",
    features: [
      "10 Arduino Uno Kits",
      "Basic Sensors & Actuators",
      "Programming Software",
      "Curriculum for 1 Year",
      "Teacher Training (2 days)",
      "Online Support",
      "Basic Project Guides",
    ],
    popular: false,
  },
  {
    id: "advanced",
    name: "Advanced Lab Package",
    price: "₹4,50,000",
    duration: "Setup + 1 year support",
    students: "Up to 50 students",
    features: [
      "20 Arduino Mega Kits",
      "Advanced Robotics Components",
      "AI Programming Tools",
      "IoT Development Boards",
      "3D Printer Access",
      "Comprehensive Curriculum",
      "Teacher Training (5 days)",
      "On-site Support",
      "Competition Preparation",
    ],
    popular: true,
  },
  {
    id: "premium",
    name: "Premium Lab Package",
    price: "₹7,50,000",
    duration: "Setup + 2 years support",
    students: "Up to 100 students",
    features: [
      "50 Complete Development Kits",
      "Professional Robotics Platform",
      "AI/ML Development Suite",
      "Advanced IoT Infrastructure",
      "Multiple 3D Printers",
      "Industry-Grade Curriculum",
      "Extensive Teacher Training",
      "Dedicated Support Manager",
      "National Competition Entry",
      "Industry Partnerships",
    ],
    popular: false,
  },
]

const topicsCovered = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Artificial Intelligence",
    description: "Machine learning, neural networks, computer vision, and natural language processing",
    projects: ["Chatbot Development", "Image Recognition", "Predictive Analytics"],
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Internet of Things",
    description: "Connected devices, sensor networks, smart systems, and data analytics",
    projects: ["Smart Home System", "Environmental Monitoring", "Industrial IoT"],
  },
  {
    icon: <Bot className="w-8 h-8" />,
    title: "Robotics Engineering",
    description: "Robot design, autonomous systems, control algorithms, and mechanical engineering",
    projects: ["Autonomous Robot", "Robotic Arm", "Drone Programming"],
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Programming & Coding",
    description: "Python, C++, JavaScript, mobile app development, and software engineering",
    projects: ["Mobile App", "Web Platform", "Game Development"],
  },
  {
    icon: <Printer className="w-8 h-8" />,
    title: "3D Printing & Design",
    description: "CAD modeling, 3D printing technologies, prototyping, and manufacturing",
    projects: ["Product Prototype", "Custom Components", "Art & Design"],
  },
]

const labFeatures = [
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Comprehensive Curriculum",
    description: "Age-appropriate learning paths from basics to advanced concepts",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Expert Training",
    description: "Professional development for teachers and ongoing support",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Certification Programs",
    description: "Industry-recognized certificates for students and educators",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Competition Preparation",
    description: "Training for national and international STEM competitions",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Project-Based Learning",
    description: "Hands-on projects that solve real-world problems",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Industry Partnerships",
    description: "Connections with leading technology companies and startups",
  },
]

const galleryImages = [
  { src: "/a2.png", alt: "A robotic work without human " },
  { src: "/a3.png", alt: "AI-Powered Drone Testing" },
  { src: "/a4.png", alt: "A robotic work with human" },
  { src: "/a5.png", alt: "Humanoid Robot Interaction" },
  { src: "/a6.png", alt: "Competition Team Training" },
  { src: "/aaa.png", alt: "Teacher Training Session" },
]

const testimonials = [
  {
    name: "Dr. Priya Sharma",
    role: "Principal, Tech International School",
    content:
      "The AI & Robotics Lab has transformed our STEM education. Students are more engaged and excited about technology than ever before.",
    rating: 5,
    image: "/dr.jpg?height=60&width=60&text=PS",
  },
  {
    name: "Rajesh Kumar",
    role: "STEM Coordinator, Future Academy",
    content:
      "Excellent support and training. Our teachers are now confident in delivering cutting-edge technology education.",
    rating: 5,
    image: "/r.jpg?height=60&width=60&text=RK",
  },
  {
    name: "Anita Desai",
    role: "Science Teacher, Innovation High",
    content:
      "The curriculum is well-structured and the hands-on approach makes complex concepts easy to understand for students.",
    rating: 5,
    image: "/an.png?height=60&width=60&text=AD",
  },
]

export default function AIRoboticsLabPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    state: "",
    students: "",
    package: "",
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
                <Badge className="bg-secondary text-secondary-foreground">🚀 21st Century Skills</Badge>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
                  AI & Robotics
                  <span className="text-primary"> Lab Setup</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Transform your school with a state-of-the-art AI & Robotics laboratory. Complete setup, training, and
                  ongoing support for next-generation STEM education.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gradient-primary hover-scale shadow-glow">
                  Get Lab Quote
                </Button>
                <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                  Schedule Demo
                </Button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>500+ Schools</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Complete Setup</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Ongoing Support</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/a1.png?height=500&width=600&text=AI+Robotics+Lab+Hero"
                alt="AI & Robotics Lab - Future of Education"
                className="w-full h-auto rounded-2xl shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Topics Covered */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Comprehensive STEM Curriculum</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Our AI & Robotics Lab covers all essential topics for 21st-century skills development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topicsCovered.map((topic, index) => (
              <Card key={index} className="hover-scale shadow-soft border-0">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-primary">{topic.icon}</div>
                  </div>
                  <CardTitle className="font-heading text-xl">{topic.title}</CardTitle>
                  <CardDescription className="text-base">{topic.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-heading font-semibold text-sm">Sample Projects:</h4>
                    <ul className="space-y-2">
                      {topic.projects.map((project, projectIndex) => (
                        <li key={projectIndex} className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>{project}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Features */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Why Choose Our Lab Setup?</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Complete end-to-end solution with everything you need for successful STEM education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {labFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover-scale shadow-soft border-0">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">{feature.icon}</div>
                  </div>
                  <CardTitle className="font-heading">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Packages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Lab Packages</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Choose the perfect package for your school's needs and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {labPackages.map((pkg) => (
              <Card
                key={pkg.id}
                className={`hover-scale shadow-soft border-0 overflow-hidden relative ${
                  pkg.popular ? "ring-2 ring-primary" : ""
                }`}
              >
                {pkg.popular && (
                  <Badge className="absolute top-4 right-4 z-10 bg-secondary text-secondary-foreground">
                    Most Popular
                  </Badge>
                )}

                <CardHeader className="pb-4">
                  <CardTitle className="font-heading text-2xl">{pkg.name}</CardTitle>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">{pkg.price}</div>
                    <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                    <p className="text-sm text-muted-foreground">{pkg.students}</p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-heading font-semibold">Package Includes:</h4>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className={`w-full ${pkg.popular ? "gradient-primary" : ""}`}>
                    {pkg.popular ? "Get Started" : "Learn More"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-16">
            <h3 className="text-2xl font-heading font-bold text-center mb-8">Package Comparison</h3>
            <Card className="overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Features</TableHead>
                    <TableHead className="text-center">Basic</TableHead>
                    <TableHead className="text-center">Advanced</TableHead>
                    <TableHead className="text-center">Premium</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Development Kits</TableCell>
                    <TableCell className="text-center">10</TableCell>
                    <TableCell className="text-center">20</TableCell>
                    <TableCell className="text-center">50</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">3D Printer Access</TableCell>
                    <TableCell className="text-center">-</TableCell>
                    <TableCell className="text-center">✓</TableCell>
                    <TableCell className="text-center">Multiple</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Teacher Training Days</TableCell>
                    <TableCell className="text-center">2</TableCell>
                    <TableCell className="text-center">5</TableCell>
                    <TableCell className="text-center">Extensive</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Support Duration</TableCell>
                    <TableCell className="text-center">6 months</TableCell>
                    <TableCell className="text-center">1 year</TableCell>
                    <TableCell className="text-center">2 years</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Competition Preparation</TableCell>
                    <TableCell className="text-center">-</TableCell>
                    <TableCell className="text-center">✓</TableCell>
                    <TableCell className="text-center">National Level</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </section>

      {/* Lab Gallery */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Lab Gallery</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              See our AI & Robotics labs in action across different schools.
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

      {/* Enquiry Form */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Lab Setup Enquiry</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Ready to transform your school with an AI & Robotics Lab? Get in touch with us.
            </p>
          </div>

          <Card className="shadow-soft border-0">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Contact Person Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Enter full name"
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
                      placeholder="Enter email address"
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
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="school">School/Institution Name *</Label>
                    <Input
                      id="school"
                      value={formData.school}
                      onChange={(e) => handleInputChange("school", e.target.value)}
                      placeholder="Enter school name"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="state">State/Region</Label>
                    <Select onValueChange={(value) => handleInputChange("state", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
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
                    <Label htmlFor="students">Expected Number of Students</Label>
                    <Input
                      id="students"
                      type="number"
                      value={formData.students}
                      onChange={(e) => handleInputChange("students", e.target.value)}
                      placeholder="Number of students"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="package">Interested Package</Label>
                  <Select onValueChange={(value) => handleInputChange("package", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select package" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic Lab Package</SelectItem>
                      <SelectItem value="advanced">Advanced Lab Package</SelectItem>
                      <SelectItem value="premium">Premium Lab Package</SelectItem>
                      <SelectItem value="custom">Custom Package</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Requirements</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Any specific requirements or questions?"
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gradient-primary">
                  Submit Enquiry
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
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Success Stories</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Hear from educators who have successfully implemented our AI & Robotics Labs.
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

      <Footer />
    </div>
  )
}
