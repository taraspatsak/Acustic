import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Volume2, Zap, Shield, HeartHandshake, Calculator, Calendar } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-secondary py-24 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold text-secondary-foreground mb-6 text-balance">
                  Професійна акустика для вашого бізнесу
                </h1>
                <p className="text-lg md:text-xl text-secondary-foreground/80 mb-8 text-pretty">
                  Магазин високоякісного аудіо обладнання у Львові. Підсилювачі, колонки, мікрофони та акустичні системи
                  для професіоналів.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="text-base">
                    <Link href="/catalog">
                      Переглянути каталог
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="text-base bg-background">
                    <Link href="/contact">Зв'язатися з нами</Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <img
                  src="/professional-audio-speakers-studio-equipment.jpg"
                  alt="Професійне аудіо обладнання"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">1+</div>
                <div className="text-sm text-muted-foreground">Рік на ринку</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Задоволених клієнтів</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">200+</div>
                <div className="text-sm text-muted-foreground">Товарів в наявності</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Підтримка клієнтів</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Чому обирають нас</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ми пропонуємо найкращі рішення для професійного аудіо обладнання
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <Volume2 className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Якість звуку</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Тільки перевірені бренди та обладнання найвищої якості</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Швидка доставка</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Доставка по Львову протягом дня, по Україні - 1-3 дні</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Гарантія якості</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Офіційна гарантія на всі товари від 1 до 3 років</CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <HeartHandshake className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Експертна підтримка</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Професійні консультації та підтримка на всіх етапах</CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Корисні інструменти</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Використовуйте наші калькулятори та календар для планування
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Calculator className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Калькулятори</CardTitle>
                  <CardDescription>Розрахуйте вартість системи та необхідну потужність обладнання</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/calculators">
                      Перейти до калькуляторів
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Calendar className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Події та Акції</CardTitle>
                  <CardDescription>Слідкуйте за нашими спеціальними пропозиціями та майстер-класами</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/events">
                      Переглянути події
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-12">
                <div className="text-center max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Готові підібрати ідеальну акустику?</h2>
                  <p className="text-lg mb-8 opacity-90">
                    Наші експерти допоможуть вам обрати оптимальне рішення для ваших потреб
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="secondary" asChild>
                      <Link href="/contact">Отримати консультацію</Link>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                    >
                      <Link href="/catalog">Дивитися каталог</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
