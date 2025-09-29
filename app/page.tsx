import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionModal } from "@/components/action-modals"
import { Cpu, Bot, Wifi, Code, GraduationCap, Users, Award, Play, Star, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
  const courses = [
    {
      icon: <Bot className="w-8 h-8" />,
      title: "AI & Machine Learning",
      description: "Learn artificial intelligence fundamentals and build smart applications",
      price: "₹4,999",
      originalPrice: "₹6,999",
      badge: "Popular",
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Robotics Engineering",
      description: "Build and program robots with Arduino and advanced sensors",
      price: "₹5,999",
      originalPrice: "₹7,999",
      badge: "Best Seller",
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "IoT Development",
      description: "Create connected devices and smart home automation systems",
      price: "₹3,999",
      originalPrice: "₹5,499",
      badge: "New",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Python Programming",
      description: "Master Python for data science, web development, and automation",
      price: "₹2,999",
      originalPrice: "₹4,499",
      badge: "",
    },
  ]

  const features = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of experience",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Hands-on Learning",
      description: "Build real projects with our comprehensive DIY kits",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certification",
      description: "Get recognized certificates upon course completion",
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Student, Grade 10",
      content: "The robotics course was amazing! I built my first robot and learned so much about programming.",
      rating: 5,
      image: "/diverse-student-girl.png",
    },
    {
      name: "Dr. Michael Chen",
      role: "Principal, Tech High School",
      content: "STEM Hub transformed our school's approach to technology education. Highly recommended!",
      rating: 5,
      image: "/placeholder-a22pz.png",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent/20 to-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-secondary text-secondary-foreground">🚀 New AI Course Available</Badge>
                <h1 className="text-4xl md:text-6xl font-heading font-bold text-balance leading-tight">
                  Future-Ready
                  <span className="text-primary"> STEM Education</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  Empower students with cutting-edge AI, Robotics, IoT, Coding, and 3D Printing courses. Build the
                  skills that matter for tomorrow's world.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <ActionModal
                  type="book"
                  trigger={
                    <Button size="lg" className="gradient-primary hover-scale shadow-glow">
                      <Play className="w-5 h-5 mr-2" />
                      Book Free Demo Class
                    </Button>
                  }
                />
                <ActionModal
                  type="learn-more"
                  trigger={
                    <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                      Learn More
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  }
                />
              </div>

              <div className="flex items-center space-x-8 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>10,000+ Students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>500+ Schools</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Expert Instructors</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/11.png"
                  alt="STEM Education - AI, Robotics, and Technology Learning"
                  className="w-full h-auto rounded-2xl shadow-soft"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Why Choose STEM Hub?</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              We're revolutionizing education with hands-on learning experiences that prepare students for the future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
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

      {/* Virtual Courses Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Popular Courses & Kits</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Comprehensive learning experiences with hands-on projects and real-world applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <Card key={index} className="hover-scale shadow-soft border-0 overflow-hidden">
                <CardHeader className="pb-4">
                  {course.badge && (
                    <Badge className="w-fit mb-2 bg-secondary text-secondary-foreground">{course.badge}</Badge>
                  )}
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-primary">{course.icon}</div>
                  </div>
                  <CardTitle className="font-heading text-lg">{course.title}</CardTitle>
                  <CardDescription className="text-sm">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">{course.price}</span>
                        <span className="text-sm text-muted-foreground line-through">{course.originalPrice}</span>
                      </div>
                    </div>
                  </div>
                  <ActionModal
                    type="enroll"
                    title={course.title}
                    description={course.description}
                    trigger={<Button className="w-full gradient-primary">Enroll Now</Button>}
                  />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <ActionModal
              type="learn-more"
              trigger={
                <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                  View All Courses
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Institutional Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">Institutional Services</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Complete STEM solutions for schools and educational institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading">STEM Lab Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Complete laboratory setup with equipment, curriculum, and training.</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="font-heading">ATL Lab</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Atal Tinkering Lab setup and management for innovative learning.</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/50 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading">Workshops</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Customized workshops and training programs for students and teachers.</CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover-scale shadow-soft border-0">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading">Tinkerfest</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Innovation competitions and maker festivals for student engagement.</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-balance">What Our Community Says</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Hear from students, teachers, and schools who have transformed their learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-soft border-0">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-4 text-pretty">"{testimonial.content}"</p>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <ActionModal
              type="learn-more"
              trigger={
                <Button size="lg" variant="outline" className="hover-scale bg-transparent">
                  View More Reviews
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
