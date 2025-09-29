"use client"

import type React from "react"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { submitToGoogleSheets, type FormSubmission } from "@/lib/google-sheets"
import {
  Play,
  Calendar,
  Clock,
  Users,
  Award,
  CheckCircle,
  Star,
  Bot,
  Cpu,
  Wifi,
  Code,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Target,
  Lightbulb,
  Loader2,
} from "lucide-react"

interface ActionModalProps {
  trigger: React.ReactNode
  type: "book" | "learn-more" | "get-started" | "enroll"
  title?: string
  description?: string
}

export function ActionModal({ trigger, type, title, description }: ActionModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getModalContent = () => {
    switch (type) {
      case "book":
        return <BookingModalContent onClose={() => setIsOpen(false)} />
      case "learn-more":
        return <LearnMoreModalContent />
      case "get-started":
        return <GetStartedModalContent onClose={() => setIsOpen(false)} />
      case "enroll":
        return <EnrollModalContent title={title} description={description} onClose={() => setIsOpen(false)} />
      default:
        return <BookingModalContent onClose={() => setIsOpen(false)} />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">{getModalContent()}</DialogContent>
    </Dialog>
  )
}

function BookingModalContent({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    ageGroup: "",
    course: "",
    date: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const submission: FormSubmission = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      date: formData.date,
      message: formData.message,
      course: formData.course,
      ageGroup: formData.ageGroup,
      submissionType: "demo",
      timestamp: new Date().toISOString(),
    }

    const result = await submitToGoogleSheets(submission, "general")

    if (result.success) {
      setSubmitStatus({ type: "success", message: result.message })
      setTimeout(() => {
        onClose()
      }, 2000)
    } else {
      setSubmitStatus({ type: "error", message: result.message })
    }

    setIsSubmitting(false)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-heading flex items-center gap-2">
          <Calendar className="w-6 h-6 text-primary" />
          Book Your Free Demo Class
        </DialogTitle>
        <DialogDescription>
          Experience our interactive STEM learning approach with a personalized demo session.
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="age">Student Age *</Label>
            <Select
              value={formData.ageGroup}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, ageGroup: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select age group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6-8">6-8 years</SelectItem>
                <SelectItem value="9-12">9-12 years</SelectItem>
                <SelectItem value="13-16">13-16 years</SelectItem>
                <SelectItem value="17+">17+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="course">Interested Course *</Label>
            <Select
              value={formData.course}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, course: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                <SelectItem value="robotics">Robotics Engineering</SelectItem>
                <SelectItem value="iot">IoT Development</SelectItem>
                <SelectItem value="coding">Python Programming</SelectItem>
                <SelectItem value="3d-printing">3D Printing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="date">Preferred Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="message">Additional Message (Optional)</Label>
            <Textarea
              id="message"
              placeholder="Any specific requirements or questions?"
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            />
          </div>

          {submitStatus && (
            <div
              className={`p-3 rounded-lg ${submitStatus.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
            >
              {submitStatus.message}
            </div>
          )}

          <Button type="submit" className="w-full gradient-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Free Demo
              </>
            )}
          </Button>
        </form>

        {/* Demo Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Play className="w-5 h-5 text-primary" />
                What to Expect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Interactive Learning Session</p>
                  <p className="text-sm text-muted-foreground">45-minute hands-on experience</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Personalized Assessment</p>
                  <p className="text-sm text-muted-foreground">Understand your learning style</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Course Recommendations</p>
                  <p className="text-sm text-muted-foreground">Tailored learning path suggestions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                Available Time Slots
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Badge variant="outline" className="justify-center py-2">
                  10:00 AM
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  2:00 PM
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  4:00 PM
                </Badge>
                <Badge variant="outline" className="justify-center py-2">
                  6:00 PM
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Available Monday to Saturday. Weekend slots also available.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                Free Demo Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  No commitment required
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Meet our expert instructors
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Try our learning platform
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  Get course materials preview
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

function LearnMoreModalContent() {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-heading flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary" />
          Discover STEM Hub
        </DialogTitle>
        <DialogDescription>Learn about our comprehensive STEM education approach and methodology.</DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="about" className="mt-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="about">About Us</TabsTrigger>
          <TabsTrigger value="methodology">Methodology</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="success">Success Stories</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-4">Our Mission</h3>
              <p className="text-muted-foreground mb-4">
                STEM Hub is dedicated to revolutionizing education by providing cutting-edge STEM learning experiences
                that prepare students for the future. We believe in hands-on, project-based learning that makes complex
                concepts accessible and engaging.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-primary" />
                  <span>Future-ready skill development</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-primary" />
                  <span>Collaborative learning environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <span>Innovation-driven curriculum</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-heading font-semibold mb-4">Why Choose Us?</h3>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h4 className="font-semibold">Expert Faculty</h4>
                        <p className="text-sm text-muted-foreground">
                          Industry professionals with 10+ years experience
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Bot className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h4 className="font-semibold">Latest Technology</h4>
                        <p className="text-sm text-muted-foreground">AI, Robotics, IoT, and emerging tech focus</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Award className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h4 className="font-semibold">Proven Results</h4>
                        <p className="text-sm text-muted-foreground">10,000+ successful students across 500+ schools</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold">1</span>
                  </div>
                  Learn
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Interactive lessons with multimedia content, expert instruction, and peer collaboration.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <span className="text-secondary font-bold">2</span>
                  </div>
                  Build
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Hands-on projects using real hardware, coding challenges, and creative problem-solving.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-accent/50 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold">3</span>
                  </div>
                  Apply
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Real-world applications, competitions, and showcase opportunities to demonstrate learning.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="curriculum" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-4">Core Subjects</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Bot className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium">Artificial Intelligence</p>
                    <p className="text-sm text-muted-foreground">Machine Learning, Neural Networks, Computer Vision</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Cpu className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium">Robotics Engineering</p>
                    <p className="text-sm text-muted-foreground">Arduino, Sensors, Automation, Control Systems</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Wifi className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium">Internet of Things</p>
                    <p className="text-sm text-muted-foreground">Connected Devices, Smart Systems, Cloud Integration</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Code className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium">Programming</p>
                    <p className="text-sm text-muted-foreground">Python, JavaScript, Web Development, Mobile Apps</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-heading font-semibold mb-4">Learning Outcomes</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Technical Proficiency</p>
                    <p className="text-sm text-muted-foreground">Master programming languages and development tools</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Problem-Solving Skills</p>
                    <p className="text-sm text-muted-foreground">Develop analytical thinking and creative solutions</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Project Management</p>
                    <p className="text-sm text-muted-foreground">
                      Learn to plan, execute, and deliver complex projects
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Collaboration</p>
                    <p className="text-sm text-muted-foreground">Work effectively in teams and communicate ideas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="success" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "My daughter learned to build her first robot in just 3 months. The instructors are amazing and the
                  curriculum is perfectly structured."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">MJ</span>
                  </div>
                  <div>
                    <p className="font-semibold">Maria Johnson</p>
                    <p className="text-sm text-muted-foreground">Parent, Grade 7 Student</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "STEM Hub transformed our school's approach to technology education. Students are more engaged and
                  excited about learning."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">RS</span>
                  </div>
                  <div>
                    <p className="font-semibold">Dr. Robert Smith</p>
                    <p className="text-sm text-muted-foreground">Principal, Tech Valley School</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}

function GetStartedModalContent({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    course: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const submission: FormSubmission = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      message: formData.message,
      course: formData.course,
      submissionType: "enrollment",
      timestamp: new Date().toISOString(),
    }

    const result = await submitToGoogleSheets(submission, "general")

    if (result.success) {
      setSubmitStatus({ type: "success", message: result.message })
      setTimeout(() => {
        onClose()
      }, 2000)
    } else {
      setSubmitStatus({ type: "error", message: result.message })
    }

    setIsSubmitting(false)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-heading flex items-center gap-2">
          <ArrowRight className="w-6 h-6 text-primary" />
          Get Started with STEM Hub
        </DialogTitle>
        <DialogDescription>Fill out your details to begin your STEM journey today.</DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="course">Interested Course</Label>
            <Select
              value={formData.course}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, course: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai-ml">AI & Machine Learning</SelectItem>
                <SelectItem value="robotics">Robotics Engineering</SelectItem>
                <SelectItem value="iot">IoT Development</SelectItem>
                <SelectItem value="coding">Python Programming</SelectItem>
                <SelectItem value="3d-printing">3D Printing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message">Additional Message</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your learning goals"
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            />
          </div>

          {submitStatus && (
            <div
              className={`p-3 rounded-lg ${submitStatus.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
            >
              {submitStatus.message}
            </div>
          )}

          <Button type="submit" className="w-full gradient-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <ArrowRight className="w-4 h-4 mr-2" />
                Get Started Now
              </>
            )}
          </Button>
        </form>

        {/* Existing content for course selection and checklist */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Individual Student</CardTitle>
                <CardDescription>Perfect for self-paced learning</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full">Choose Plan</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow border-primary">
              <CardHeader className="text-center">
                <Badge className="w-fit mx-auto mb-2">Most Popular</Badge>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">School Program</CardTitle>
                <CardDescription>Comprehensive institutional solution</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full gradient-primary">Get Quote</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Workshop</CardTitle>
                <CardDescription>Short-term intensive programs</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full bg-transparent" variant="outline">
                  Explore
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg">
            <h3 className="text-lg font-heading font-semibold mb-4">Quick Start Checklist</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Book a free demo class to experience our teaching methodology</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-muted-foreground" />
                <span>Choose your preferred course and learning schedule</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-muted-foreground" />
                <span>Receive your starter kit and access to learning platform</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-muted-foreground" />
                <span>Start building your first project with expert guidance</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button size="lg" className="gradient-primary" onClick={onClose}>
              <Calendar className="w-5 h-5 mr-2" />
              Book Free Demo Class
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

function EnrollModalContent({
  title,
  description,
  onClose,
}: { title?: string; description?: string; onClose: () => void }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    ageGroup: "",
    schedule: "",
    experience: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const submission: FormSubmission = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      message: formData.message,
      course: title || "Course Enrollment",
      ageGroup: formData.ageGroup,
      schedule: formData.schedule,
      experience: formData.experience,
      submissionType: "enrollment",
      timestamp: new Date().toISOString(),
    }

    const result = await submitToGoogleSheets(submission, "general")

    if (result.success) {
      setSubmitStatus({ type: "success", message: result.message })
      setTimeout(() => {
        onClose()
      }, 2000)
    } else {
      setSubmitStatus({ type: "error", message: result.message })
    }

    setIsSubmitting(false)
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-heading flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-primary" />
          Enroll in {title || "Course"}
        </DialogTitle>
        <DialogDescription>
          {description || "Complete your enrollment and start your learning journey."}
        </DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="studentFirstName">Student First Name *</Label>
              <Input
                id="studentFirstName"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="studentLastName">Student Last Name *</Label>
              <Input
                id="studentLastName"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="studentEmail">Email Address *</Label>
            <Input
              id="studentEmail"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div>
            <Label htmlFor="studentPhone">Phone Number</Label>
            <Input
              id="studentPhone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="studentAddress">Address</Label>
            <Input
              id="studentAddress"
              placeholder="Enter your address"
              value={formData.address}
              onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="studentAge">Age Group *</Label>
            <Select
              value={formData.ageGroup}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, ageGroup: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select age group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6-8">6-8 years</SelectItem>
                <SelectItem value="9-12">9-12 years</SelectItem>
                <SelectItem value="13-16">13-16 years</SelectItem>
                <SelectItem value="17+">17+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="schedule">Preferred Schedule</Label>
            <Select
              value={formData.schedule}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, schedule: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select schedule" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekday-morning">Weekday Morning (10 AM - 12 PM)</SelectItem>
                <SelectItem value="weekday-afternoon">Weekday Afternoon (2 PM - 4 PM)</SelectItem>
                <SelectItem value="weekday-evening">Weekday Evening (6 PM - 8 PM)</SelectItem>
                <SelectItem value="weekend">Weekend (10 AM - 12 PM)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="experience">Previous Experience</Label>
            <Select
              value={formData.experience}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, experience: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Complete Beginner</SelectItem>
                <SelectItem value="some">Some Experience</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {submitStatus && (
            <div
              className={`p-3 rounded-lg ${submitStatus.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
            >
              {submitStatus.message}
            </div>
          )}

          <Button type="submit" className="w-full gradient-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <GraduationCap className="w-4 h-4 mr-2" />
                Complete Enrollment
              </>
            )}
          </Button>
        </form>

        {/* Course Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Course Includes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Complete DIY kit delivered to your home</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>24/7 access to learning platform</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Live interactive sessions with experts</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Project-based assignments and assessments</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Certificate of completion</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Lifetime community access</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Payment Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span>Full Payment</span>
                  <Badge>Save 15%</Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span>3 Monthly Installments</span>
                  <Badge variant="outline">No Interest</Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <span>6 Monthly Installments</span>
                  <Badge variant="outline">Low Interest</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Money-Back Guarantee</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Not satisfied with the course? Get a full refund within the first 30 days, no questions asked.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
