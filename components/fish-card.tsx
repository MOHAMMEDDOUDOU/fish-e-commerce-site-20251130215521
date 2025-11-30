"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart, Fish } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface FishProduct {
  id: number
  name: string
  nameEn: string
  description: string
  price: string
  image: string
  weight: string
}

interface FishCardProps {
  fish: FishProduct
}

export function FishCard({ fish }: FishCardProps) {
  return (
    <div className="group glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
        <Image src={fish.image || "/placeholder.svg"} alt={fish.name} fill className="object-cover" />

        <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded-full">
          <span className="text-xs font-bold text-foreground flex items-center gap-1">
            <Fish className="h-3 w-3" />
            طازج اليوم
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="p-4 sm:p-5 md:p-6">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-1">{fish.name}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground font-mono">{fish.nameEn}</p>
            </div>
            {/* weight removed as requested */}
          </div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{fish.description}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-primary">{fish.price}</span>
            <span className="text-base sm:text-lg text-muted-foreground">ريال</span>
          </div>

          {(!('available' in fish) || (fish as any).available) ? (
            <Link href={`/order/${fish.id}`} className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full relative overflow-hidden group/btn bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="flex items-center justify-center gap-2 font-bold">
                  <ShoppingCart className="h-4 w-4" />
                  اطلب الآن
                </span>
                <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              </Button>
            </Link>
          ) : (
            <div className="w-full sm:w-auto">
              <Button size="lg" disabled className="w-full bg-gray-300 text-white">
                غير متوفر
              </Button>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">جودة مضمونة</span>
          </div>
        </div>
      </div>
    </div>
  )
}
