"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import {
  Bot,
  Cpu,
  Wifi,
  Code,
  Printer,
  Wrench,
  Zap,
  Package,
  Search,
  Filter,
  Heart,
  ShoppingCart,
  Star,
  Eye,
} from "lucide-react"

const categories = [
  { id: "all", name: "All Products", icon: <Package className="w-4 h-4" /> },
  { id: "robotics", name: "Robotics Products", icon: <Bot className="w-4 h-4" /> },
  { id: "iot", name: "IoT Products", icon: <Wifi className="w-4 h-4" /> },
  { id: "ai", name: "AI Course", icon: <Cpu className="w-4 h-4" /> },
  { id: "3d-printing", name: "3D Printing Courses", icon: <Printer className="w-4 h-4" /> },
  { id: "coding", name: "Coding Courses", icon: <Code className="w-4 h-4" /> },
  { id: "arduino", name: "Arduino Kits", icon: <Zap className="w-4 h-4" /> },
  { id: "diy", name: "DIY Electronics Kits", icon: <Wrench className="w-4 h-4" /> },
  { id: "bundles", name: "STEM Bundles", icon: <Package className="w-4 h-4" /> },
]

const products = [
  {
    id: 1,
    title: "AI & Machine Learning Starter Kit",
    description: "Complete kit with Python programming, TensorFlow basics, and hands-on projects",
    price: "₹4,999",
    originalPrice: "₹6,999",
    discount: "29% OFF",
    category: "ai",
    badge: "Popular",
    rating: 4.8,
    reviews: 156,
    image: "/kit 1.png?height=300&width=400&text=AI+Kit",
    images: [
      "/kit 1.png?height=400&width=600&text=AI+Kit+Main",
      "/placeholder.svg?height=400&width=600&text=AI+Kit+Components",
      "/placeholder.svg?height=400&width=600&text=AI+Kit+Projects",
    ],
    features: ["Python Programming Guide", "TensorFlow Tutorial", "5 AI Projects", "Online Support"],
  },
  {
    id: 2,
    title: "Advanced Robotics Engineering Kit",
    description: "Build autonomous robots with Arduino, sensors, and advanced programming",
    price: "₹5,999",
    originalPrice: "₹7,999",
    discount: "25% OFF",
    category: "robotics",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 203,
    image: "/kit 2.png?height=300&width=400&text=Robotics+Kit",
    images: [
      "/kit 2.png?height=400&width=600&text=Robotics+Kit+Main",
      "/placeholder.svg?height=400&width=600&text=Robot+Assembly",
      "/placeholder.svg?height=400&width=600&text=Robot+Programming",
    ],
    features: ["Arduino Uno R3", "Multiple Sensors", "Servo Motors", "Programming Guide"],
  },
  {
    id: 3,
    title: "IoT Smart Home Development Kit",
    description: "Create connected devices and smart home automation systems",
    price: "₹3,999",
    originalPrice: "₹5,499",
    discount: "27% OFF",
    category: "iot",
    badge: "New",
    rating: 4.7,
    reviews: 89,
    image: "/kit 3.png?height=300&width=400&text=IoT+Kit",
    images: [
      "/kit 3.png?height=400&width=600&text=IoT+Kit+Main",
      "/placeholder.svg?height=400&width=600&text=Smart+Devices",
      "/placeholder.svg?height=400&width=600&text=IoT+Dashboard",
    ],
    features: ["ESP32 Board", "WiFi Module", "Sensors Pack", "Mobile App"],
  },
  {
    id: 4,
    title: "Python Programming Mastery Course",
    description: "Master Python for data science, web development, and automation",
    price: "₹2,999",
    originalPrice: "₹4,499",
    discount: "33% OFF",
    category: "coding",
    badge: "",
    rating: 4.6,
    reviews: 312,
    image: "/kit 4.png?height=300&width=400&text=Python+Course",
    images: [
      "/kit 4.png?height=400&width=600&text=Python+Course+Main",
      "/placeholder.svg?height=400&width=600&text=Code+Examples",
      "/placeholder.svg?height=400&width=600&text=Projects",
    ],
    features: ["50+ Hours Content", "Real Projects", "Certificate", "Lifetime Access"],
  },
  {
    id: 5,
    title: "3D Printing & Design Workshop",
    description: "Learn 3D modeling, printing techniques, and create amazing projects",
    price: "₹6,999",
    originalPrice: "₹8,999",
    discount: "22% OFF",
    category: "3d-printing",
    badge: "",
    rating: 4.5,
    reviews: 67,
    image: "/kit 5.png?height=300&width=400&text=3D+Printing",
    images: [
      "/kit 5.png?height=400&width=600&text=3D+Printing+Main",
      "/placeholder.svg?height=400&width=600&text=3D+Models",
      "/placeholder.svg?height=400&width=600&text=Printed+Objects",
    ],
    features: ["CAD Software Training", "3D Printer Access", "Design Projects", "Material Guide"],
  },
  {
    id: 6,
    title: "Arduino Mega Starter Bundle",
    description: "Complete Arduino kit with sensors, actuators, and project guides",
    price: "₹3,499",
    originalPrice: "₹4,999",
    discount: "30% OFF",
    category: "arduino",
    badge: "",
    rating: 4.8,
    reviews: 145,
    image: "/kit 6.png?height=300&width=400&text=Arduino+Bundle",
    images: [
      "/kit 6.png?height=400&width=600&text=Arduino+Bundle+Main",
      "/placeholder.svg?height=400&width=600&text=Components",
      "/placeholder.svg?height=400&width=600&text=Projects",
    ],
    features: ["Arduino Mega", "40+ Components", "Project Book", "Online Tutorials"],
  },
  {
    id: 7,
    title: "DIY Electronics Lab Kit",
    description: "Build circuits, learn electronics fundamentals, and create gadgets",
    price: "₹2,499",
    originalPrice: "₹3,499",
    discount: "29% OFF",
    category: "diy",
    badge: "",
    rating: 4.4,
    reviews: 98,
    image: "/kit 7.png?height=300&width=400&text=DIY+Electronics",
    images: [
      "/kit 7.png?height=400&width=600&text=DIY+Kit+Main",
      "/placeholder.svg?height=400&width=600&text=Circuit+Board",
      "/placeholder.svg?height=400&width=600&text=Electronic+Components",
    ],
    features: ["Breadboard", "Electronic Components", "Circuit Diagrams", "Multimeter"],
  },
  {
    id: 8,
    title: "Complete STEM Learning Bundle",
    description: "All-in-one package with AI, Robotics, IoT, and Coding courses",
    price: "₹12,999",
    originalPrice: "₹19,999",
    discount: "35% OFF",
    category: "bundles",
    badge: "Best Value",
    rating: 4.9,
    reviews: 78,
    image: "/kit 8.png?height=300&width=400&text=STEM+Bundle",
    images: [
      "/kit 8.png?height=400&width=600&text=STEM+Bundle+Main",
      "/placeholder.svg?height=400&width=600&text=All+Kits",
      "/placeholder.svg?height=400&width=600&text=Learning+Path",
    ],
    features: ["4 Complete Courses", "All Hardware Kits", "1-Year Support", "Certification"],
  },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[0] | null>(null)
  const { dispatch } = useCart()

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = (product: (typeof products)[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id.toString(),
        name: product.title,
        price: Number.parseFloat(product.price.replace("₹", "").replace(",", "")),
        image: product.image,
        category: product.category,
      },
    })
  }

  const ProductQuickView = ({ product }: { product: (typeof products)[0] }) => (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="font-heading text-2xl">{product.title}</DialogTitle>
        <DialogDescription>{product.description}</DialogDescription>
      </DialogHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Images */}
        <div className="space-y-4">
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((image, index) => (
                <CarouselItem key={index}>
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.title} - Image ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            {product.badge && <Badge className="bg-secondary text-secondary-foreground">{product.badge}</Badge>}
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">{product.price}</span>
              <span className="text-lg text-muted-foreground line-through">{product.originalPrice}</span>
              <Badge variant="destructive">{product.discount}</Badge>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-heading font-semibold">What's Included:</h4>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex space-x-3">
            <Button className="flex-1 gradient-primary" onClick={() => addToCart(product)}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
            <Button variant="outline" size="icon">
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  )

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">STEM Courses & Kits</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Discover our comprehensive collection of hands-on learning experiences in AI, Robotics, IoT, and more.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search courses and kits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Categories */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-heading">Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.icon}
                    <span className="ml-2">{category.name}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="group hover-scale shadow-soft border-0 overflow-hidden">
                  <div className="relative">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-48 object-cover"
                    />
                    {product.badge && (
                      <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">
                        {product.badge}
                      </Badge>
                    )}
                    <Badge variant="destructive" className="absolute top-2 right-2">
                      {product.discount}
                    </Badge>

                    {/* Quick View Button */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => setSelectedProduct(product)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <ProductQuickView product={product} />
                    </Dialog>
                  </div>

                  <CardHeader className="pb-2">
                    <CardTitle className="font-heading text-lg line-clamp-2">{product.title}</CardTitle>
                    <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="flex items-center space-x-1 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-xl font-bold text-primary">{product.price}</span>
                          <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => setSelectedProduct(product)}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </DialogTrigger>
                        <ProductQuickView product={product} />
                      </Dialog>

                      <Button className="flex-1 gradient-primary" onClick={() => addToCart(product)}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>

                      <Button variant="outline" size="icon">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-heading font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
