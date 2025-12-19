"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { Calculator, Zap } from "lucide-react"

export default function CalculatorsPage() {
  const [roomLength, setRoomLength] = useState("")
  const [roomWidth, setRoomWidth] = useState("")
  const [roomHeight, setRoomHeight] = useState("")
  const [eventType, setEventType] = useState("")
  const [powerResult, setPowerResult] = useState<number | null>(null)

  const [speakerQty, setSpeakerQty] = useState("")
  const [speakerPrice, setSpeakerPrice] = useState("")
  const [ampQty, setAmpQty] = useState("")
  const [ampPrice, setAmpPrice] = useState("")
  const [micQty, setMicQty] = useState("")
  const [micPrice, setMicPrice] = useState("")
  const [priceResult, setPriceResult] = useState<number | null>(null)

  const calculatePower = () => {
    const length = Number.parseFloat(roomLength)
    const width = Number.parseFloat(roomWidth)
    const height = Number.parseFloat(roomHeight)

    if (isNaN(length) || isNaN(width) || isNaN(height) || !eventType) {
      alert("Будь ласка, заповніть всі поля")
      return
    }

    const volume = length * width * height
    let multiplier = 1

    switch (eventType) {
      case "conference":
        multiplier = 0.5
        break
      case "concert":
        multiplier = 2
        break
      case "club":
        multiplier = 3
        break
      case "restaurant":
        multiplier = 0.7
        break
      default:
        multiplier = 1
    }

    const power = Math.ceil(volume * multiplier)
    setPowerResult(power)
  }

  const calculatePrice = () => {
    const speakers = Number.parseInt(speakerQty) || 0
    const spPrice = Number.parseFloat(speakerPrice) || 0
    const amps = Number.parseInt(ampQty) || 0
    const aPrice = Number.parseFloat(ampPrice) || 0
    const mics = Number.parseInt(micQty) || 0
    const mPrice = Number.parseFloat(micPrice) || 0

    const total = speakers * spPrice + amps * aPrice + mics * mPrice
    setPriceResult(total)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Калькулятори</h1>
            <p className="text-lg text-muted-foreground">
              Інструменти для розрахунку необхідної потужності та вартості обладнання
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Power Calculator */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Калькулятор потужності</CardTitle>
                    <CardDescription>Розрахуйте необхідну потужність системи</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="length">Довжина приміщення (м)</Label>
                  <Input
                    id="length"
                    type="number"
                    placeholder="10"
                    value={roomLength}
                    onChange={(e) => setRoomLength(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="width">Ширина приміщення (м)</Label>
                  <Input
                    id="width"
                    type="number"
                    placeholder="8"
                    value={roomWidth}
                    onChange={(e) => setRoomWidth(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="height">Висота стелі (м)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="3"
                    value={roomHeight}
                    onChange={(e) => setRoomHeight(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="event-type">Тип заходу</Label>
                  <Select value={eventType} onValueChange={setEventType}>
                    <SelectTrigger id="event-type">
                      <SelectValue placeholder="Оберіть тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conference">Конференція</SelectItem>
                      <SelectItem value="concert">Концерт</SelectItem>
                      <SelectItem value="club">Клуб/Дискотека</SelectItem>
                      <SelectItem value="restaurant">Ресторан/Кафе</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={calculatePower} className="w-full">
                  Розрахувати потужність
                </Button>

                {powerResult !== null && (
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm text-muted-foreground mb-1">Рекомендована потужність:</p>
                    <p className="text-2xl font-bold text-primary">{powerResult} Вт</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      *Розрахунок базується на об'ємі приміщення та типі заходу
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Price Calculator */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Calculator className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle>Калькулятор вартості</CardTitle>
                    <CardDescription>Підрахуйте загальну вартість системи</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="speaker-qty">Кількість колонок</Label>
                    <Input
                      id="speaker-qty"
                      type="number"
                      placeholder="2"
                      value={speakerQty}
                      onChange={(e) => setSpeakerQty(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="speaker-price">Ціна за одиницю (₴)</Label>
                    <Input
                      id="speaker-price"
                      type="number"
                      placeholder="20000"
                      value={speakerPrice}
                      onChange={(e) => setSpeakerPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amp-qty">Кількість підсилювачів</Label>
                    <Input
                      id="amp-qty"
                      type="number"
                      placeholder="1"
                      value={ampQty}
                      onChange={(e) => setAmpQty(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amp-price">Ціна за одиницю (₴)</Label>
                    <Input
                      id="amp-price"
                      type="number"
                      placeholder="30000"
                      value={ampPrice}
                      onChange={(e) => setAmpPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="mic-qty">Кількість мікрофонів</Label>
                    <Input
                      id="mic-qty"
                      type="number"
                      placeholder="2"
                      value={micQty}
                      onChange={(e) => setMicQty(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mic-price">Ціна за одиницю (₴)</Label>
                    <Input
                      id="mic-price"
                      type="number"
                      placeholder="5000"
                      value={micPrice}
                      onChange={(e) => setMicPrice(e.target.value)}
                    />
                  </div>
                </div>

                <Button onClick={calculatePrice} className="w-full" variant="secondary">
                  Розрахувати вартість
                </Button>

                {priceResult !== null && (
                  <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                    <p className="text-sm text-muted-foreground mb-1">Загальна вартість:</p>
                    <p className="text-2xl font-bold text-accent">{priceResult.toLocaleString("uk-UA")} ₴</p>
                    <p className="text-xs text-muted-foreground mt-2">*Без урахування доставки та встановлення</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
