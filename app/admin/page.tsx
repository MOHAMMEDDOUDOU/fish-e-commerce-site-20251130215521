"use client"

import { AdminFishCard } from "@/components/admin-fish-card"
import { OceanBackground } from "@/components/ocean-background"
import { Shield, Fish, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AddProductDialog } from "@/components/add-product-dialog"
import { useState, useEffect } from "react"

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([])
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products")
      if (res.ok) {
        const data = await res.json()
        const mapped = (data || []).map((r: any) => ({
          id: r.id,
          name: r.name,
          nameEn: r.name_en || r.nameEn || '',
          description: r.description || '',
          price: String(r.price),
          image: (r.image_urls && Array.isArray(r.image_urls) && r.image_urls.length > 0) ? r.image_urls[0] : r.image_url || '',
          weight: r.weight || '',
          available: r.available,
          stock: r.stock,
          category: r.category,
        }))
        setProducts(mapped)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  return (
    <main className="relative min-h-screen overflow-hidden">
      <OceanBackground />

      <div className="relative z-10">
        <header className="glass-card m-4 rounded-2xl">
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">لوحة التحكم - Admin</h1>
                <p className="text-sm text-muted-foreground">إدارة المنتجات والطلبات</p>
              </div>
            </div>
          </div>
        </header>

        <section className="container mx-auto px-6 py-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
              <Fish className="h-8 w-8 text-primary" />
              إدارة المنتجات
            </h2>
            <p className="text-lg text-muted-foreground mb-6">عدد المنتجات: {products.length}</p>

            <div className="flex justify-center mb-8">
              <Button
                onClick={() => setAddDialogOpen(true)}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                إضافة منتج جديد
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((fish) => (
              <AdminFishCard key={fish.id} fish={fish} />
            ))}
          </div>
        </section>

        <AddProductDialog
          open={addDialogOpen}
          onOpenChange={setAddDialogOpen}
          onProductAdded={fetchProducts}
        />
      </div>
    </main>
  )
}
