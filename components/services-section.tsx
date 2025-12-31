import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Key, TrendingUp } from "lucide-react"

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-4 text-primary">
            See how Divine Home can help
          </h2>
          <p className="text-muted-foreground text-lg">
            Ready to jump in? Here's how we can help you find your way.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Service 1 */}
          <Card className="text-center border-none shadow-none bg-transparent hover:bg-gray-50 transition-colors duration-300 p-6 rounded-2xl">
            <div className="mx-auto bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Home className="h-8 w-8 text-primary" />
            </div>
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl font-bold text-primary mb-2">Buy a Home</CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                Find your place with an immersive photo experience and the most listings, including things you won't find anywhere else.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button variant="outline" className="mt-4 border-primary text-primary hover:bg-primary hover:text-white font-semibold">
                Browse Homes
              </Button>
            </CardContent>
          </Card>

          {/* Service 2 */}
          <Card className="text-center border-none shadow-none bg-transparent hover:bg-gray-50 transition-colors duration-300 p-6 rounded-2xl">
            <div className="mx-auto bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Key className="h-8 w-8 text-primary" />
            </div>
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl font-bold text-primary mb-2">Rent a Home</CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                We’re creating a seamless online experience – from shopping on the largest rental network, to applying, to paying rent.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button variant="outline" className="mt-4 border-primary text-primary hover:bg-primary hover:text-white font-semibold">
                Find Rentals
              </Button>
            </CardContent>
          </Card>

          {/* Service 3 */}
          <Card className="text-center border-none shadow-none bg-transparent hover:bg-gray-50 transition-colors duration-300 p-6 rounded-2xl">
            <div className="mx-auto bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-xl font-bold text-primary mb-2">Sell a Home</CardTitle>
              <CardDescription className="text-base text-muted-foreground">
                No matter what path you take to sell your home, we can help you navigate a successful sale.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Button variant="outline" className="mt-4 border-primary text-primary hover:bg-primary hover:text-white font-semibold">
                See Options
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
