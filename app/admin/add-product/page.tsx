"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Save, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function AddProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    nameEn: "",
    price: "",
    stock: "",
    available: true,
    category: "fish",
    description: "",
    weight: "",
  })
  const [imagePreview, setImagePreview] = useState<string>("")
  const [loading, setLoading] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        nameEn: formData.nameEn,
        price: Number(formData.price),
        stock: Number(formData.stock),
        available: formData.available,
        category: formData.category,
        image_url: imagePreview || null,
        description: formData.description || null,
      }

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        alert("تم إضافة المنتج بنجاح!")
        router.push("/admin")
      } else {
        alert("فشل في إضافة المنتج")
      }
    } catch (err) {
      console.error(err)
      alert("حدث خطأ أثناء الإضافة")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative z-10 min-h-screen py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6 hover:shadow-lg transition-all"
          >
            <ArrowRight className="h-4 w-4" />
            <span className="text-sm font-medium">العودة إلى الإدارة</span>
          </Link>

          <div className="glass-card rounded-3xl overflow-hidden p-6 sm:p-8 md:p-10">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">إضافة منتج جديد</h1>
              <p className="text-muted-foreground">قم بملء البيانات لإضافة منتج جديد</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="image" className="text-foreground font-medium">
                  صورة المنتج
                </Label>
                <div className="flex flex-col gap-4">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
                    <Image
                      src={imagePreview || "/placeholder.svg"}
                      alt="معاينة الصورة"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <Label htmlFor="image" className="flex-1 cursor-pointer">
                      <div className="flex items-center justify-center gap-2 glass-card hover:bg-accent/50 transition-colors rounded-lg p-3 border border-border/50">
                        <Upload className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-foreground">رفع صورة</span>
                      </div>
                    </Label>
                  </div>
                </div>
              </div>

              {/* Product Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-medium">
                  اسم المنتج *
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass-card border-border/50"
                  placeholder="مثال: سلمون طازج"
                  required
                />
              </div>

              {/* Product Name English */}
              <div className="space-y-2">
                <Label htmlFor="nameEn" className="text-foreground font-medium">
                  اسم المنتج بالإنجليزي *
                </Label>
                <Input
                  id="nameEn"
                  value={formData.nameEn}
                  onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                  className="glass-card border-border/50"
                  placeholder="Example: Fresh Salmon"
                  required
                />
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price" className="text-foreground font-medium">
                    السعر (ريال) *
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="glass-card border-border/50"
                    placeholder="120"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stock" className="text-foreground font-medium">
                    المخزون (العدد) *
                  </Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="glass-card border-border/50"
                    placeholder="10"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category" className="text-foreground font-medium">
                  النوع *
                </Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="glass-card border-border/50">
                    <SelectValue placeholder="اختر النوع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fish">أسماك</SelectItem>
                    <SelectItem value="meat">لحوم</SelectItem>
                    <SelectItem value="chicken">دجاج</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Weight */}
              <div className="space-y-2">
                <Label htmlFor="weight" className="text-foreground font-medium">
                  الوزن
                </Label>
                <Input
                  id="weight"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  className="glass-card border-border/50"
                  placeholder="1 كجم"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-foreground font-medium">
                  الوصف
                  <span className="text-muted-foreground text-sm mr-2">(اختياري)</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="glass-card border-border/50 min-h-[100px] resize-none"
                  placeholder="وصف تفصيلي عن المنتج..."
                />
              </div>

              {/* Availability */}
              <div className="space-y-2">
                <Label className="text-foreground font-medium">الحالة</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={formData.available}
                      onChange={() => setFormData({ ...formData, available: true })}
                      className="w-4 h-4"
                    />
                    <span className="text-foreground">متوفر</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={!formData.available}
                      onChange={() => setFormData({ ...formData, available: false })}
                      className="w-4 h-4"
                    />
                    <span className="text-foreground">غير متوفر</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white h-12 disabled:opacity-50"
                >
                  <Save className="h-5 w-5 ml-2" />
                  {loading ? "جاري الإضافة..." : "إضافة المنتج"}
                </Button>
                <Link href="/admin" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="glass-card border-border/50 hover:bg-accent/50 h-12 w-full"
                  >
                    إلغاء
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
