"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, Phone } from "lucide-react"
import { useState } from "react"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <span className="text-lg font-bold text-primary-foreground">ТП</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight">Тарас Пацак</span>
              <span className="text-xs text-muted-foreground">Акустика</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Головна
            </Link>
            <Link href="/catalog" className="text-sm font-medium hover:text-primary transition-colors">
              Каталог
            </Link>
            <Link href="/calculators" className="text-sm font-medium hover:text-primary transition-colors">
              Калькулятори
            </Link>
            <Link href="/events" className="text-sm font-medium hover:text-primary transition-colors">
              Події та Акції
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
              Про нас
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              Контакти
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden md:flex bg-transparent" asChild>
              <Link href="/contact">
                <Phone className="h-4 w-4 mr-2" />
                Зв'язатися
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t border-border">
            <Link
              href="/"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Головна
            </Link>
            <Link
              href="/catalog"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Каталог
            </Link>
            <Link
              href="/calculators"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Калькулятори
            </Link>
            <Link
              href="/events"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Події та Акції
            </Link>
            <Link
              href="/about"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Про нас
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Контакти
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
