// ""use client"

// import type React from "react"

// import { useState } from "react"
// import { Navigation } from "@/components/navigation"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import {
//   GraduationCap,
//   Users,
//   Award,
//   Target,
//   BookOpen,
//   Trophy,
//   CheckCircle,
//   Building,
//   Lightbulb,
//   Zap,
//   Rocket,
// } from "lucide-react"

// const programs = [
//   {
//     id: "atl-lab",
//     title: "ATL Lab Setup & Management",
//     description: "Complete Atal Tinkering Lab setup with equipment, training, and ongoing support",
//     icon: <Lightbulb className="w-8 h-8" />,
//     features: [
//       "Complete lab infrastructure setup",
//       "Equipment procurement and installation",
//       "Teacher training and certification",
//       "Curriculum development and implementation",
//       "Student project mentoring",
//       "Competition preparation",
//       "Ongoing technical support",
//     ],
//     benefits: ["Government compliance", "Expert guidance", "Proven methodology", "Continuous support"],
//   },
//   {
//     id: "tinkerfest",
//     title: "Tinkerfest & Innovation Events",
//     description: "Organize engaging innovation festivals and maker competitions for students",
//     icon: <Trophy className="w-8 h-8" />,
//     features: [
//       "Event planning and management",
//       "Competition design and judging",
//       "Expert panel coordination",
//       "Student team formation",
//       "Project showcase platforms",
//       "Awards and recognition",
//       "Media coverage and promotion",
//     ],
//     benefits: ["Student engagement", "Innovation culture", "Community building", "Recognition platform"],
//   },
//   {
//     id: "workshops",
//     title: "Customized School Workshops",
//     description: "Tailored STEM workshops designed specifically for your school's needs",
//     icon: <Users className="w-8 h-8" />,
//     features: [
//       "Curriculum alignment",
//       "Age-appropriate content",
//       "Hands-on project activities",
//       "Expert instructor deployment",
//       "Take-home learning kits",
//       "Progress assessment",
//       "Certificate distribution",
//     ],
//     benefits: ["Flexible scheduling", "Custom content", "Expert delivery", "Measurable outcomes"],
//   },
//   {
//     id: "stem-programs",
//     title: "STEM Innovation Programs",
//     description: "Comprehensive STEM education programs to transform your school's approach",
//     icon: <Rocket className="w-8 h-8" />,
//     features: [
//       "Complete curriculum overhaul",
//       "Teacher professional development",
//       "Student assessment systems",
//       "Parent engagement programs",
//       "Industry partnership facilitation",
//       "Research project guidance",
//       "Innovation showcase events",
//     ],
//     benefits: ["Holistic transformation", "Long-term impact", "Community involvement", "Future readiness"],
//   },
// ]

// const caseStudies = [
//   {
//     school: "Tech International School, Mumbai",
//     program: "Complete STEM Lab Setup",
//     students: 500,
//     results: [
//       "40% increase in science scores",
//       "15 national competition winners",
//       "100% teacher satisfaction",
//       "Featured in education magazines",
//     ],
//     testimonial:
//       "The transformation has been remarkable. Our students are now confident innovators and problem solvers.",
//     principal: "Dr. Meera Patel",
//     image: "/s1.jpg?height=300&width=400&text=Tech+International+School",
//   },
//   {
//     school: "Future Academy, Bangalore",
//     program: "ATL Lab & Tinkerfest",
//     students: 300,
//     results: [
//       "50+ innovative projects created",
//       "State-level recognition received",
//       "90% student engagement increase",
//       "Media coverage in 5+ publications",
//     ],
//     testimonial:
//       "Our ATL lab has become the heart of innovation in our school. Students spend hours creating amazing projects.",
//     principal: "Prof. Rajesh Kumar",
//     image: "/s2.jpg?height=300&width=400&text=Future+Academy",
//   },
//   {
//     school: "Innovation High School, Delhi",
//     program: "STEM Workshop Series",
//     students: 200,
//     results: [
//       "25 workshops conducted successfully",
//       "95% student satisfaction rate",
//       "10 teacher certifications earned",
//       "Parent appreciation program launched",
//     ],
//     testimonial:
//       "The workshops have ignited a passion for STEM in our students. The quality of instruction is exceptional.",
//     principal: "Ms. Anita Sharma",
//     image: "/s3.jpg?height=300&width=400&text=Innovation+High+School",
//   },
// ]

// export default function ForSchoolsPage() {
//   const [formData, setFormData] = useState({
//     schoolName: "",
//     contactPerson: "",
//     email: "",
//     phone: "",
//     state: "",
//     students: "",
//     program: "",
//     message: "",
//   })

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }))
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     console.log("Form submitted:", formData)
//     // Handle form submission
//   }

//   return (
//     <div className="min-h-screen">
//       <Navigation />

//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-accent/20 to-primary/10 py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div className="space-y-8">
//               <div className="space-y-4">
//                 <Badge className="bg-secondary text-secondary-foreground">🏫 Transform Your School</Badge>
//                 <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
//                   STEM Solutions
//                   <span className="text-primary"> for Schools</span>
//                 </h1>
//                 <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
//                   Comprehensive STEM education programs, ATL lab setups, innovation events, and customized workshops to
//                   prepare your students for the future.
//                 </p>
//               </div>

//               <div className="flex flex-col sm:flex-row gap-4">
//                 <Button size="lg" className="gradient-primary hover-scale shadow-glow">
//                   Schedule Consultation
//                 </Button>
//                 <Button size="lg" variant="outline" className="hover-scale bg-transparent">
//                   Download Brochure
//                 </Button>
//               </div>

//               <div className="flex items-center space-x-8 text-sm text-muted-foreground">
//                 <div className="flex items-center space-x-2">
//                   <Building className="w-5 h-5 text-primary" />
//                   <span>500+ Schools</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Users className="w-5 h-5 text-primary" />
//                   <span>50,000+ Students</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Award className="w-5 h-5 text-primary" />
//                   <span>Expert Support</span>
//                 </div>
//               </div>
//             </div>

//             <div className="relative">
//               <img
//                 src="/s4.jpg?height=500&width=600&text=Schools+STEM+Program"
//                 alt="STEM Solutions for Schools"
//                 className="w-full h-auto rounded-2xl shadow-soft"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Programs Overview */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Our School Programs</h2>
//             <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
//               Comprehensive solutions designed to integrate STEM education seamlessly into your school curriculum.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {programs.map((program) => (
//               <Card key={program.id} className="hover-scale shadow-soft border-0">
//                 <CardHeader>
//                   <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
//                     <div className="text-primary">{program.icon}</div>
//                   </div>
//                   <CardTitle className="font-heading text-xl">{program.title}</CardTitle>
//                   <CardDescription className="text-base">{program.description}</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-6">
//                   <div className="space-y-3">
//                     <h4 className="font-heading font-semibold">What's Included:</h4>
//                     <ul className="space-y-2">
//                       {program.features.map((feature, index) => (
//                         <li key={index} className="flex items-center space-x-2 text-sm">
//                           <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div className="space-y-3">
//                     <h4 className="font-heading font-semibold">Key Benefits:</h4>
//                     <div className="flex flex-wrap gap-2">
//                       {program.benefits.map((benefit, index) => (
//                         <Badge key={index} variant="secondary" className="text-xs">
//                           {benefit}
//                         </Badge>
//                       ))}
//                     </div>
//                   </div>

//                   <Button className="w-full gradient-primary">Learn More</Button>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Case Studies */}
//       <section className="py-16 bg-muted/30">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Success Stories</h2>
//             <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
//               See how schools across India have transformed their STEM education with our programs.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {caseStudies.map((study, index) => (
//               <Card key={index} className="hover-scale shadow-soft border-0">
//                 <div className="relative">
//                   <img
//                     src={study.image || "/placeholder.svg"}
//                     alt={study.school}
//                     className="w-full h-48 object-cover rounded-t-lg"
//                   />
//                   <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
//                     {study.students} Students
//                   </Badge>
//                 </div>

//                 <CardHeader>
//                   <CardTitle className="font-heading text-lg">{study.school}</CardTitle>
//                   <CardDescription>{study.program}</CardDescription>
//                 </CardHeader>

//                 <CardContent className="space-y-4">
//                   <div className="space-y-2">
//                     <h4 className="font-heading font-semibold text-sm">Results Achieved:</h4>
//                     <ul className="space-y-1">
//                       {study.results.map((result, resultIndex) => (
//                         <li key={resultIndex} className="flex items-center space-x-2 text-sm">
//                           <div className="w-2 h-2 bg-primary rounded-full"></div>
//                           <span>{result}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <div className="border-t pt-4">
//                     <p className="text-sm text-muted-foreground italic mb-2">"{study.testimonial}"</p>
//                     <p className="text-sm font-medium">- {study.principal}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="py-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Why Schools Choose Us</h2>
//             <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
//               We're the trusted partner for schools looking to excel in STEM education.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <GraduationCap className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Expert Curriculum</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   Curriculum designed by industry experts and education specialists
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Users className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Comprehensive Training</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   Extensive teacher training and ongoing professional development
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Target className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Proven Results</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   Track record of improving student engagement and academic performance
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <BookOpen className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Complete Support</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   End-to-end support from setup to ongoing program management
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Trophy className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Competition Ready</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   Prepare students for national and international STEM competitions
//                 </CardDescription>
//               </CardContent>
//             </Card>

//             <Card className="text-center hover-scale shadow-soft border-0">
//               <CardHeader>
//                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Zap className="w-6 h-6 text-primary" />
//                 </div>
//                 <CardTitle className="font-heading">Future Ready</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <CardDescription className="text-base">
//                   Curriculum aligned with industry trends and future skill requirements
//                 </CardDescription>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* Inquiry Form */}
//       <section className="py-16 bg-muted/30">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Partner with Us</h2>
//             <p className="text-xl text-muted-foreground text-pretty">
//               Ready to transform your school's STEM education? Let's discuss how we can help.
//             </p>
//           </div>

//           <Card className="shadow-soft border-0">
//             <CardContent className="p-8">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <Label htmlFor="schoolName">School Name *</Label>
//                     <Input
//                       id="schoolName"
//                       value={formData.schoolName}
//                       onChange={(e) => handleInputChange("schoolName", e.target.value)}
//                       placeholder="Enter school name"
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="contactPerson">Contact Person *</Label>
//                     <Input
//                       id="contactPerson"
//                       value={formData.contactPerson}
//                       onChange={(e) => handleInputChange("contactPerson", e.target.value)}
//                       placeholder="Principal/Coordinator name"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <Label htmlFor="email">Email Address *</Label>
//                     <Input
//                       id="email"
//                       type="email"
//                       value={formData.email}
//                       onChange={(e) => handleInputChange("email", e.target.value)}
//                       placeholder="Enter email address"
//                       required
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="phone">Phone Number *</Label>
//                     <Input
//                       id="phone"
//                       value={formData.phone}
//                       onChange={(e) => handleInputChange("phone", e.target.value)}
//                       placeholder="Enter phone number"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div className="space-y-2">
//                     <Label htmlFor="state">State/Region</Label>
//                     <Select onValueChange={(value) => handleInputChange("state", value)}>
//                       <SelectTrigger>
//                         <SelectValue placeholder="Select state" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="maharashtra">Maharashtra</SelectItem>
//                         <SelectItem value="karnataka">Karnataka</SelectItem>
//                         <SelectItem value="delhi">Delhi</SelectItem>
//                         <SelectItem value="gujarat">Gujarat</SelectItem>
//                         <SelectItem value="rajasthan">Rajasthan</SelectItem>
//                         <SelectItem value="other">Other</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="students">Number of Students</Label>
//                     <Input
//                       id="students"
//                       type="number"
//                       value={formData.students}
//                       onChange={(e) => handleInputChange("students", e.target.value)}
//                       placeholder="Total student count"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="program">Interested Program</Label>
//                   <Select onValueChange={(value) => handleInputChange("program", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select program" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="atl-lab">ATL Lab Setup</SelectItem>
//                       <SelectItem value="tinkerfest">Tinkerfest Events</SelectItem>
//                       <SelectItem value="workshops">School Workshops</SelectItem>
//                       <SelectItem value="stem-programs">STEM Innovation Programs</SelectItem>
//                       <SelectItem value="multiple">Multiple Programs</SelectItem>
//                       <SelectItem value="consultation">Need Consultation</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="message">Additional Information</Label>
//                   <Textarea
//                     id="message"
//                     value={formData.message}
//                     onChange={(e) => handleInputChange("message", e.target.value)}
//                     placeholder="Tell us about your school's specific needs and goals..."
//                     rows={4}
//                   />
//                 </div>

//                 <Button type="submit" size="lg" className="w-full gradient-primary">
//                   Submit Partnership Inquiry
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   )
// }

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
// NOTE: We assume these Dialog components exist in your project structure
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog" 
import {
  GraduationCap,
  Users,
  Award,
  Target,
  BookOpen,
  Trophy,
  CheckCircle,
  Building,
  Lightbulb,
  Zap,
  Rocket,
  X,
} from "lucide-react"

// --- Data Declarations (Unchanged) ---

const programs = [
  {
    id: "atl-lab",
    title: "ATL Lab Setup & Management",
    description: "Complete Atal Tinkering Lab setup with equipment, training, and ongoing support",
    icon: <Lightbulb className="w-8 h-8" />,
    features: [
      "Complete lab infrastructure setup",
      "Equipment procurement and installation",
      "Teacher training and certification",
      "Curriculum development and implementation",
      "Student project mentoring",
      "Competition preparation",
      "Ongoing technical support",
    ],
    benefits: ["Government compliance", "Expert guidance", "Proven methodology", "Continuous support"],
  },
  {
    id: "tinkerfest",
    title: "Tinkerfest & Innovation Events",
    description: "Organize engaging innovation festivals and maker competitions for students",
    icon: <Trophy className="w-8 h-8" />,
    features: [
      "Event planning and management",
      "Competition design and judging",
      "Expert panel coordination",
      "Student team formation",
      "Project showcase platforms",
      "Awards and recognition",
      "Media coverage and promotion",
    ],
    benefits: ["Student engagement", "Innovation culture", "Community building", "Recognition platform"],
  },
  {
    id: "workshops",
    title: "Customized School Workshops",
    description: "Tailored STEM workshops designed specifically for your school's needs",
    icon: <Users className="w-8 h-8" />,
    features: [
      "Curriculum alignment",
      "Age-appropriate content",
      "Hands-on project activities",
      "Expert instructor deployment",
      "Take-home learning kits",
      "Progress assessment",
      "Certificate distribution",
    ],
    benefits: ["Flexible scheduling", "Custom content", "Expert delivery", "Measurable outcomes"],
  },
  {
    id: "stem-programs",
    title: "STEM Innovation Programs",
    description: "Comprehensive STEM education programs to transform your school's approach",
    icon: <Rocket className="w-8 h-8" />,
    features: [
      "Complete curriculum overhaul",
      "Teacher professional development",
      "Student assessment systems",
      "Parent engagement programs",
      "Industry partnership facilitation",
      "Research project guidance",
      "Innovation showcase events",
    ],
    benefits: ["Holistic transformation", "Long-term impact", "Community involvement", "Future readiness"],
  },
]

const caseStudies = [
  {
    school: "Tech International School, Mumbai",
    program: "Complete STEM Lab Setup",
    students: 500,
    results: [
      "40% increase in science scores",
      "15 national competition winners",
      "100% teacher satisfaction",
      "Featured in education magazines",
    ],
    testimonial:
      "The transformation has been remarkable. Our students are now confident innovators and problem solvers.",
    principal: "Dr. Meera Patel",
    image: "/s1.jpg?height=300&width=400&text=Tech+International+School",
  },
  {
    school: "Future Academy, Bangalore",
    program: "ATL Lab & Tinkerfest",
    students: 300,
    results: [
      "50+ innovative projects created",
      "State-level recognition received",
      "90% student engagement increase",
      "Media coverage in 5+ publications",
    ],
    testimonial:
      "Our ATL lab has become the heart of innovation in our school. Students spend hours creating amazing projects.",
    principal: "Prof. Rajesh Kumar",
    image: "/s2.jpg?height=300&width=400&text=Future+Academy",
  },
  {
    school: "Innovation High School, Delhi",
    program: "STEM Workshop Series",
    students: 200,
    results: [
      "25 workshops conducted successfully",
      "95% student satisfaction rate",
      "10 teacher certifications earned",
      "Parent appreciation program launched",
    ],
    testimonial:
      "The workshops have ignited a passion for STEM in our students. The quality of instruction is exceptional.",
    principal: "Ms. Anita Sharma",
    image: "/s3.jpg?height=300&width=400&text=Innovation+High+School",
  },
]

// --- Component Definition ---

export default function ForSchoolsPage() {
  // --- STATE MANAGEMENT ---

  // 1. Consultation/Booking Form State & Handlers
  const [bookingData, setBookingData] = useState({
    name: "",
    email: "",
    number: "",
    address: "",
    date: "",
    message: "",
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null)
  const [bookingError, setBookingError] = useState<string | null>(null)
  
  // New state for modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false) 

  const handleBookingChange = (field: string, value: string) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }

  const handleBookingSubmit = async (e: React.FormEvent, type: "free-demo-booking" | "consultation-booking") => {
    e.preventDefault()
    setBookingLoading(true)
    setBookingSuccess(null)
    setBookingError(null)
    try {
      const res = await fetch("/api/google-sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "booking",
          data: {
            name: bookingData.name,
            email: bookingData.email,
            phone: bookingData.number,
            address: bookingData.address,
            date: bookingData.date,
            message: bookingData.message,
            submissionType: type, // Dynamic type for Demo or Consultation
            timestamp: new Date().toISOString(),
          },
        }),
      })
      const result = await res.json()
      if (result.success) {
        setBookingSuccess(type === "consultation-booking" 
            ? "Consultation submitted successfully! We'll reach out shortly. 📅"
            : "Demo Class submitted successfully! We'll confirm the date soon. 📅"
        )
        // Clear form data on success
        setBookingData({
          name: "", email: "", number: "", address: "", date: "", message: "",
        })
        // Optionally close modal after a successful submission (e.g., after 2 seconds)
        // setTimeout(() => setIsModalOpen(false), 2000); 
      } else {
        setBookingError(result.message || "Failed to submit. Please try again. 😔")
      }
    } catch (err) {
      console.error(err)
      setBookingError("Error submitting form. 😢")
    }
    setBookingLoading(false)
  }

  // 2. Partnership Inquiry Form State & Handlers (Unchanged)
  const [formData, setFormData] = useState({
    schoolName: "", contactPerson: "", email: "", phone: "", state: "",
    students: "", program: "", message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSuccess(null)
    setError(null)
    // ... (rest of the handleSubmit logic remains the same)
    try {
      const res = await fetch("/api/google-sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "inquiry",
          data: {
            name: formData.contactPerson,
            organization: formData.schoolName,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            inquiryType: formData.program || "school-partnership",
            timestamp: new Date().toISOString(),
            state: formData.state,
            students: formData.students,
          },
        }),
      })
      const result = await res.json()
      if (result.success) {
        setSuccess("Inquiry submitted successfully! We'll be in touch soon. 🚀")
        setFormData({ schoolName: "", contactPerson: "", email: "", phone: "", state: "", students: "", program: "", message: "", })
      } else {
        setError(result.message || "Failed to submit inquiry. Please try again. 😔")
      }
    } catch (err) {
      console.error(err)
      setError("An unexpected error occurred while submitting the inquiry. 😢")
    }
    setLoading(false)
  }
  
  // Function to render the common booking form fields (for reuse)
  const renderBookingForm = (submitType: "free-demo-booking" | "consultation-booking") => (
    <form onSubmit={(e) => handleBookingSubmit(e, submitType)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor={`booking-${submitType}-name`}>Name *</Label>
          <Input id={`booking-${submitType}-name`} value={bookingData.name} onChange={(e) => handleBookingChange("name", e.target.value)} placeholder="Enter your name" required disabled={bookingLoading} />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`booking-${submitType}-email`}>Email *</Label>
          <Input id={`booking-${submitType}-email`} type="email" value={bookingData.email} onChange={(e) => handleBookingChange("email", e.target.value)} placeholder="Enter your email" required disabled={bookingLoading} />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor={`booking-${submitType}-number`}>Phone Number *</Label>
          <Input id={`booking-${submitType}-number`} value={bookingData.number} onChange={(e) => handleBookingChange("number", e.target.value)} placeholder="Enter your phone number" required disabled={bookingLoading} />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`booking-${submitType}-address`}>Address *</Label>
          <Input id={`booking-${submitType}-address`} value={bookingData.address} onChange={(e) => handleBookingChange("address", e.target.value)} placeholder="Enter your address" required disabled={bookingLoading} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`booking-${submitType}-date`}>Preferred Date *</Label>
        <Input id={`booking-${submitType}-date`} type="date" value={bookingData.date} onChange={(e) => handleBookingChange("date", e.target.value)} required disabled={bookingLoading} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`booking-${submitType}-message`}>Message</Label>
        <Textarea id={`booking-${submitType}-message`} value={bookingData.message} onChange={(e) => handleBookingChange("message", e.target.value)} placeholder="Any specific requirements or questions? (e.g., specific subject, preferred time)" rows={3} disabled={bookingLoading} />
      </div>
      {bookingSuccess && <p className="text-green-600 font-medium text-center border border-green-200 bg-green-50 p-3 rounded-lg">{bookingSuccess}</p>}
      {bookingError && <p className="text-red-600 font-medium text-center border border-red-200 bg-red-50 p-3 rounded-lg">{bookingError}</p>}
      <Button type="submit" size="lg" className="w-full gradient-primary" disabled={bookingLoading}>
        {bookingLoading ? "Submitting..." : (submitType === "consultation-booking" ? "Schedule Consultation" : "Book Free Demo Class")}
      </Button>
    </form>
  )

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* 1. Schedule Consultation MODAL */}
      {/* Note: This assumes you have a Dialog/Modal component setup in your project */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px] md:max-w-3xl">
          <DialogHeader className="space-y-1">
            <DialogTitle className="text-2xl font-heading font-bold">Schedule Your Free Consultation</DialogTitle>
            <DialogDescription>
              Provide your details, and an expert will contact you to discuss your school's needs.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {renderBookingForm("consultation-booking")}
          </div>
        </DialogContent>
      </Dialog>
      
      {/* --- REMAINDER OF THE PAGE JSX --- */}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent/20 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-secondary text-secondary-foreground">🏫 Transform Your School</Badge>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
                  STEM Solutions
                  <span className="text-primary"> for Schools</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Comprehensive STEM education programs, ATL lab setups, innovation events, and customized workshops to
                  prepare your students for the future.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {/* *** THIS IS THE UPDATED BUTTON *** It now uses the onClick handler to open the modal. 
                */}
                <Button 
                  size="lg" 
                  className="gradient-primary hover-scale shadow-glow"
                  onClick={() => setIsModalOpen(true)}
                >
                  Schedule Consultation
                </Button>
                <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                  Download Brochure
                </Button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Building className="w-5 h-5 text-primary" />
                  <span>500+ Schools</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>50,000+ Students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>Expert Support</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/s4.jpg?height=500&width=600&text=Schools+STEM+Program"
                alt="STEM Solutions for Schools"
                className="w-full h-auto rounded-2xl shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Programs Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Our School Programs</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Comprehensive solutions designed to integrate STEM education seamlessly into your school curriculum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program) => (
              <Card key={program.id} className="hover-scale shadow-soft border-0">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <div className="text-primary">{program.icon}</div>
                  </div>
                  <CardTitle className="font-heading text-xl">{program.title}</CardTitle>
                  <CardDescription className="text-base">{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="font-heading font-semibold">What's Included:</h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heading font-semibold">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.benefits.map((benefit, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full gradient-primary">Learn More</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Demo Class Booking Form */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Book a Free Demo Class 🚀</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Fill the form below to schedule your free, no-obligation demo class.
            </p>
          </div>
          <Card className="shadow-soft border-0">
            <CardContent className="p-8">
              {/* Reuses the rendering function */}
              {renderBookingForm("free-demo-booking")}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- */}

      {/* Case Studies (Unchanged) */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Success Stories</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              See how schools across India have transformed their STEM education with our programs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="hover-scale shadow-soft border-0">
                <div className="relative">
                  <img
                    src={study.image || "/placeholder.svg"}
                    alt={study.school}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                    {study.students} Students
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="font-heading text-lg">{study.school}</CardTitle>
                  <CardDescription>{study.program}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-heading font-semibold text-sm">Results Achieved:</h4>
                    <ul className="space-y-1">
                      {study.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm text-muted-foreground italic mb-2">"{study.testimonial}"</p>
                    <p className="text-sm font-medium">- {study.principal}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Why Choose Us (Unchanged) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Why Schools Choose Us</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              We're the trusted partner for schools looking to excel in STEM education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Expert Curriculum</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Curriculum designed by industry experts and education specialists
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Comprehensive Training</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Extensive teacher training and ongoing professional development
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Proven Results</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Track record of improving student engagement and academic performance
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Complete Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  End-to-end support from setup to ongoing program management
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Competition Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Prepare students for national and international STEM competitions
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-heading">Future Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Curriculum aligned with industry trends and future skill requirements
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* --- */}

      {/* Partnership Inquiry Form (Unchanged) */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Partner with Us</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Ready to transform your school's STEM education? Let's discuss a long-term partnership.
            </p>
          </div>

          <Card className="shadow-soft border-0">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="schoolName">School Name *</Label>
                    <Input id="schoolName" value={formData.schoolName} onChange={(e) => handleInputChange("schoolName", e.target.value)} placeholder="Enter school name" required disabled={loading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input id="contactPerson" value={formData.contactPerson} onChange={(e) => handleInputChange("contactPerson", e.target.value)} placeholder="Principal/Coordinator name" required disabled={loading} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} placeholder="Enter email address" required disabled={loading} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input id="phone" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} placeholder="Enter phone number" required disabled={loading} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="state">State/Region</Label>
                    <Select onValueChange={(value) => handleInputChange("state", value)} value={formData.state} disabled={loading}>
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
                    <Label htmlFor="students">Number of Students</Label>
                    <Input id="students" type="number" value={formData.students} onChange={(e) => handleInputChange("students", e.target.value)} placeholder="Total student count" disabled={loading} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="program">Interested Program</Label>
                  <Select onValueChange={(value) => handleInputChange("program", value)} value={formData.program} disabled={loading}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="atl-lab">ATL Lab Setup</SelectItem>
                      <SelectItem value="tinkerfest">Tinkerfest Events</SelectItem>
                      <SelectItem value="workshops">School Workshops</SelectItem>
                      <SelectItem value="stem-programs">STEM Innovation Programs</SelectItem>
                      <SelectItem value="multiple">Multiple Programs</SelectItem>
                      <SelectItem value="consultation">Need Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Additional Information</Label>
                  <Textarea id="message" value={formData.message} onChange={(e) => handleInputChange("message", e.target.value)} placeholder="Tell us about your school's specific needs and goals..." rows={4} disabled={loading} />
                </div>
                
                {success && <p className="text-green-600 font-medium text-center border border-green-200 bg-green-50 p-3 rounded-lg">{success}</p>}
                {error && <p className="text-red-600 font-medium text-center border border-red-200 bg-red-50 p-3 rounded-lg">{error}</p>}

                <Button type="submit" size="lg" className="w-full gradient-primary" disabled={loading}>
                  {loading ? "Submitting Inquiry..." : "Submit Partnership Inquiry"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* --- */}

      <Footer />
    </div>
  )
}