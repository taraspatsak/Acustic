import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Професійна колонка JBL PRX815W",
    category: "Колонки",
    price: 28500,
    image: "/jbl-professional-speaker.jpg",
    description: 'Потужна 15" активна колонка з Wi-Fi',
    inStock: true,
  },
  {
    id: 2,
    name: "Студійний мікрофон Shure SM7B",
    category: "Мікрофони",
    price: 12400,
    image: "/shure-sm7b-microphone.jpg",
    description: "Легендарний динамічний мікрофон",
    inStock: true,
  },
  {
    id: 3,
    name: "Підсилювач Crown XTi 4002",
    category: "Підсилювачі",
    price: 34900,
    image: "/crown-power-amplifier.jpg",
    description: "2-канальний підсилювач 4000W",
    inStock: true,
  },
  {
    id: 4,
    name: "Активна колонка QSC K12.2",
    category: "Колонки",
    price: 22300,
    image: "/qsc-active-speaker.jpg",
    description: '12" двосмугова активна акустика',
    inStock: false,
  },
  {
    id: 5,
    name: "Бездротова система Sennheiser EW-D",
    category: "Бездротові системи",
    price: 18700,
    image: "/sennheiser-wireless-system.jpg",
    description: "Цифрова бездротова система",
    inStock: true,
  },
  {
    id: 6,
    name: "Мікшерний пульт Yamaha MG16XU",
    category: "Мікшери",
    price: 15600,
    image: "/yamaha-mixing-console.jpg",
    description: "16-канальний аналоговий мікшер",
    inStock: true,
  },
]

const categories = ["Всі товари", "Колонки", "Мікрофони", "Підсилювачі", "Бездротові системи", "Мікшери"]

export default function CatalogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Каталог продукції</h1>
              <p className="text-lg text-muted-foreground">
                Професійне аудіо обладнання для студій, концертів та івентів
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <Button key={category} variant="outline" size="sm">
                  {category}
                </Button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="flex flex-col">
                  <CardHeader className="p-0">
                    <div className="relative h-64 overflow-hidden rounded-t-lg">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      {!product.inStock && (
                        <Badge className="absolute top-4 right-4" variant="secondary">
                          Немає в наявності
                        </Badge>
                      )}
                      {product.inStock && (
                        <Badge className="absolute top-4 right-4 bg-green-600 hover:bg-green-700">В наявності</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 pt-6">
                    <Badge variant="outline" className="mb-3">
                      {product.category}
                    </Badge>
                    <CardTitle className="mb-2 text-xl">{product.name}</CardTitle>
                    <CardDescription className="mb-4">{product.description}</CardDescription>
                    <div className="text-2xl font-bold text-primary">{product.price.toLocaleString("uk-UA")} ₴</div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full" disabled={!product.inStock}>
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      {product.inStock ? "Замовити" : "Повідомити про наявність"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
