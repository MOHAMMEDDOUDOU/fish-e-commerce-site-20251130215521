"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import Image from "next/image"
import type { FishProduct } from "@/lib/fish-products"
import { EditFishDialog } from "./edit-fish-dialog"

interface AdminFishCardProps {
  fish: FishProduct
}

export function AdminFishCard({ fish }: AdminFishCardProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [fishState, setFishState] = useState<FishProduct>(fish)
  const [deleted, setDeleted] = useState(false)

  return (
    <>
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
          <Image src={fish.image || "/placeholder.svg"} alt={fish.name} fill className="object-cover" />
          <div className="absolute top-3 right-3 glass-card px-2 py-1 rounded-lg">
            <span className="text-xs font-bold text-foreground">#{fish.id}</span>
          </div>
        </div>

        {!deleted && (
          <div className="p-5">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-foreground mb-1">{fish.name}</h3>
              <p className="text-sm text-muted-foreground font-mono mb-2">{fish.nameEn}</p>
              <p className="text-sm text-muted-foreground">{fish.description}</p>
            </div>

            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border/50">
              <div>
                <span className="text-2xl font-bold text-primary">{fish.price}</span>
                <span className="text-lg text-muted-foreground"> ريال</span>
              </div>
              <div className="glass-card px-3 py-1 rounded-lg">
                <span className="text-sm text-muted-foreground">{fish.weight}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={() => setEditDialogOpen(true)}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                size="sm"
              >
                <Edit className="h-4 w-4 mr-2" />
                تعديل
              </Button>

              <Button
                onClick={async () => {
                  try {
                    const res = await fetch(`/api/products/${fishState.id}`, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ available: true })
                    })
                    if (res.ok) {
                      const updated = await res.json()
                      setFishState(updated)
                    }
                  } catch (err) {
                    console.error(err)
                  }
                }}
                size="sm"
                className={`px-3 ${fishState.available
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-transparent border border-gray-300 text-gray-400 hover:bg-gray-50'
                  }`}
              >
                متوفر
              </Button>

              <Button
                onClick={async () => {
                  try {
                    const res = await fetch(`/api/products/${fishState.id}`, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ available: false })
                    })
                    if (res.ok) {
                      const updated = await res.json()
                      setFishState(updated)
                    }
                  } catch (err) {
                    console.error(err)
                  }
                }}
                size="sm"
                className={`px-3 ${!fishState.available
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-transparent border border-gray-300 text-gray-400 hover:bg-gray-50'
                  }`}
              >
                غير متوفر
              </Button>

              <Button
                variant="destructive"
                size="sm"
                className="px-4"
                onClick={async () => {
                  if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return
                  try {
                    const res = await fetch(`/api/products/${fishState.id}`, { method: 'DELETE' })
                    if (res.ok) {
                      setDeleted(true)
                    }
                  } catch (err) {
                    console.error(err)
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <EditFishDialog
        fish={fishState}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSave={(updated: FishProduct) => setFishState(updated)}
      />
    </>
  )
}
