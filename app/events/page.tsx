"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin } from "lucide-react"
import { useState } from "react"

const events = [
  {
    id: 1,
    title: "Знижка 20% на всі підсилювачі",
    type: "discount",
    date: "2024-12-15",
    endDate: "2024-12-31",
    time: "Цілий день",
    location: "Онлайн та в магазині",
    description: "Спеціальна новорічна акція на професійні підсилювачі відомих брендів.",
  },
  {
    id: 2,
    title: "Майстер-клас: Налаштування акустики",
    type: "workshop",
    date: "2024-12-20",
    time: "18:00 - 20:00",
    location: "Магазин, Львів",
    description: "Безкоштовний майстер-клас з налаштування акустичних систем від наших експертів.",
  },
  {
    id: 3,
    title: "Презентація нових бездротових систем",
    type: "event",
    date: "2025-01-10",
    time: "17:00 - 19:00",
    location: "Магазин, Львів",
    description: "Презентація нових моделей бездротових мікрофонних систем Sennheiser.",
  },
  {
    id: 4,
    title: "Розпродаж мікрофонів",
    type: "discount",
    date: "2025-01-15",
    endDate: "2025-01-30",
    time: "Цілий день",
    location: "Онлайн та в магазині",
    description: "Спеціальні ціни на студійні та сценічні мікрофони до кінця місяця.",
  },
]

export default function EventsPage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())

  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case "discount":
        return { label: "Акція", color: "bg-accent text-accent-foreground" }
      case "workshop":
        return { label: "Майстер-клас", color: "bg-primary text-primary-foreground" }
      case "event":
        return { label: "Подія", color: "bg-secondary text-secondary-foreground" }
      default:
        return { label: "Подія", color: "bg-muted" }
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Події та Акції</h1>
            <p className="text-lg text-muted-foreground">
              Слідкуйте за нашими спеціальними пропозиціями, майстер-класами та подіями
            </p>
          </div>

          {/* Calendar Component */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Грудень 2024</CardTitle>
                <CardDescription>Найближчі події</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 text-center mb-2">
                  {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"].map((day) => (
                    <div key={day} className="text-xs font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2 text-center">
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const hasEvent = events.some((event) => {
                      const eventDate = new Date(event.date).getDate()
                      return eventDate === day
                    })
                    return (
                      <div
                        key={day}
                        className={`p-2 rounded-md text-sm ${
                          hasEvent
                            ? "bg-primary text-primary-foreground font-semibold"
                            : "hover:bg-muted cursor-pointer"
                        }`}
                      >
                        {day}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-2 space-y-6">
              {events.map((event) => {
                const typeInfo = getEventTypeLabel(event.type)
                return (
                  <Card key={event.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={typeInfo.color}>{typeInfo.label}</Badge>
                          </div>
                          <CardTitle className="text-xl mb-2">{event.title}</CardTitle>
                          <CardDescription>{event.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(event.date).toLocaleDateString("uk-UA", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                            {event.endDate &&
                              ` - ${new Date(event.endDate).toLocaleDateString("uk-UA", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
