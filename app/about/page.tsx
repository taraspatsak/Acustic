import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Users, TrendingUp } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Про нас</h1>
              <p className="text-lg text-muted-foreground">Магазин професійної акустики у Львові</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl font-bold mb-4">Тарас Пацак - Акустика</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Ми - молода та амбітна компанія, що спеціалізується на продажу професійного аудіо обладнання у
                    Львові. З 2024 року ми допомагаємо нашим клієнтам підібрати ідеальне звукове рішення для будь-якої
                    задачі.
                  </p>
                  <p>
                    Наша місія - робити професійний звук доступним для кожного. Ми працюємо тільки з перевіреними
                    брендами та пропонуємо експертні консультації на всіх етапах співпраці.
                  </p>
                  <p>
                    За перший рік роботи ми встигли здобути довіру понад 500 клієнтів - від музикантів та звукорежисерів
                    до власників ресторанів та концертних майданчиків.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <img src="/audio-equipment-store-interior.jpg" alt="Магазин акустики" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Наша місія</h3>
                    <p className="text-sm text-muted-foreground">Робити професійний звук доступним для всіх</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Якість</h3>
                    <p className="text-sm text-muted-foreground">Тільки оригінальне обладнання з гарантією</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Команда</h3>
                    <p className="text-sm text-muted-foreground">Досвідчені експерти зі звуку</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4">
                      <TrendingUp className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Розвиток</h3>
                    <p className="text-sm text-muted-foreground">Постійне розширення асортименту</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="bg-card rounded-lg p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6 text-center">Наші цінності</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold text-xl mb-3">Чесність</h3>
                  <p className="text-muted-foreground">
                    Ми завжди даємо чесні рекомендації, навіть якщо це означає запропонувати дешевший варіант.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-3">Експертність</h3>
                  <p className="text-muted-foreground">
                    Наша команда має багаторічний досвід роботи зі звуком та постійно підвищує кваліфікацію.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-3">Підтримка</h3>
                  <p className="text-muted-foreground">
                    Ми супроводжуємо наших клієнтів на всіх етапах - від вибору до налаштування обладнання.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
