"use client"

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, Save, X } from "lucide-react"
import type { FishProduct } from "@/lib/fish-products"
import Image from "next/image"
import { uploadMultipleImagesToCloudinary } from "@/lib/cloudinary"

interface EditFishDialogProps {
  fish: FishProduct
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave?: (updated: FishProduct) => void
}

interface ImagePreview {
  url: string
  isUploading?: boolean
}

export function EditFishDialog({ fish, open, onOpenChange, onSave }: EditFishDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    available: true,
    category: "fish",
    description: "",
  })
  const [imagePreviews, setImagePreviews] = useState<ImagePreview[]>([])
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // تحميل بيانات المنتج عند فتح النافذة
  useEffect(() => {
    if (!open) return
      ; (async () => {
        try {
          const res = await fetch(`/api/products/${(fish as any).id}`)
          if (res.ok) {
            const data = await res.json()
            console.log('📦 Loaded product data:', data)
            setFormData({
              name: data.name || '',
              price: String(data.price ?? ''),
              stock: String(data.stock ?? ''),
              available: data.available ?? true,
              category: data.category || 'fish',
              description: data.description || '',
            })
            // تحميل الصور الموجودة
            const existingImages = data.image_urls && Array.isArray(data.image_urls)
              ? data.image_urls.map((url: string) => ({ url, isUploading: false }))
              : []
            console.log('🖼️ Loaded images:', existingImages)
            setImagePreviews(existingImages)
          } else {
            console.error('❌ Failed to load product:', await res.text())
          }
        } catch (err) {
          console.error('❌ Error loading product:', err)
        }
      })()
  }, [open, fish])

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    for (let i = 0; i < files.length; i++) {
      const file = files[i]

      // إضافة معاينة محلية أولاً
      const reader = new FileReader()
      reader.onloadend = () => {
        const preview: ImagePreview = {
          url: reader.result as string,
          isUploading: true,
        }
        setImagePreviews((prev) => [...prev, preview])

        // ثم رفع إلى Cloudinary
        uploadMultipleImagesToCloudinary([file])
          .then((urls) => {
            // استبدال المعاينة المحلية برابط Cloudinary
            setImagePreviews((prev) =>
              prev.map((p) =>
                p.url === reader.result ? { url: urls[0], isUploading: false } : p
              )
            )
          })
          .catch((err) => {
            console.error("خطأ في الرفع:", err)
            // إزالة الصورة في حالة الخطأ
            setImagePreviews((prev) => prev.filter((p) => p.url !== reader.result))
            alert("فشل في رفع الصورة")
          })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = (urlToRemove: string) => {
    setImagePreviews((prev) => prev.filter((p) => p.url !== urlToRemove))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "اسم المنتج مطلوب"
    if (!formData.price) newErrors.price = "السعر مطلوب"
    if (!formData.stock) newErrors.stock = "المخزون مطلوب"
    if (imagePreviews.length === 0) newErrors.images = "يجب إضافة صورة واحدة على الأقل"
    if (imagePreviews.some((p) => p.isUploading)) newErrors.images = "يرجى انتظار انتهاء رفع الصور"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    try {
      const payload = {
        name: formData.name,
        price: Number(formData.price),
        stock: Number(formData.stock),
        available: formData.available,
        category: formData.category,
        image_urls: imagePreviews.map((p) => p.url),
        description: formData.description || null,
      }

      const res = await fetch(`/api/products/${(fish as any).id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        const updated = await res.json()
        alert("تم تحديث المنتج بنجاح!")
        if (onSave) onSave(updated)
        onOpenChange(false)
        window.location.reload()
      } else {
        const error = await res.json()
        alert(error.error || "فشل في تحديث المنتج")
      }
    } catch (err) {
      console.error(err)
      alert("حدث خطأ أثناء التحديث")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white border-2 border-gray-300 rounded-lg shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-black">تعديل المنتج</DialogTitle>
          <DialogDescription className="text-gray-700">
            قم بتعديل معلومات المنتج وحفظ التغييرات
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Image Upload */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-black font-medium">صور المنتج *</Label>
              {errors.images && <span className="text-red-600 text-sm font-medium">{errors.images}</span>}
            </div>

            {/* Image Previews Grid */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mb-4">
                {imagePreviews.map((preview, idx) => (
                  <div key={idx} className="relative group">
                    <div className="relative h-24 w-full rounded-lg overflow-hidden bg-gray-200">
                      <Image
                        src={preview.url}
                        alt={`معاينة ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                      {preview.isUploading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                        </div>
                      )}
                    </div>
                    {!preview.isUploading && (
                      <button
                        type="button"
                        onClick={() => removeImage(preview.url)}
                        className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 shadow-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* File Input */}
            <div className="flex items-center gap-2">
              <Input
                id="images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="hidden"
              />
              <Label htmlFor="images" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 transition-colors rounded-lg p-3 border-2 border-blue-300">
                  <Upload className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-black">رفع صور</span>
                </div>
              </Label>
            </div>
          </div>

          {/* Product Name */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="name" className="text-black font-medium">
                اسم المنتج *
              </Label>
              {errors.name && <span className="text-red-600 text-sm">{errors.name}</span>}
            </div>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value })
                setErrors({ ...errors, name: "" })
              }}
              className="bg-white text-black border-2 border-gray-300"
              placeholder="مثال: سلمون طازج"
              required
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="price" className="text-black font-medium">
                  السعر (ريال) *
                </Label>
                {errors.price && <span className="text-red-600 text-sm">{errors.price}</span>}
              </div>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => {
                  setFormData({ ...formData, price: e.target.value })
                  setErrors({ ...errors, price: "" })
                }}
                className="bg-white text-black border-2 border-gray-300"
                placeholder="120"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="stock" className="text-black font-medium">
                  المخزون (kg) *
                </Label>
                {errors.stock && <span className="text-red-600 text-sm">{errors.stock}</span>}
              </div>
              <Input
                id="stock"
                type="number"
                value={formData.stock}
                onChange={(e) => {
                  setFormData({ ...formData, stock: e.target.value })
                  setErrors({ ...errors, stock: "" })
                }}
                className="bg-white text-black border-2 border-gray-300"
                placeholder="10"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category" className="text-black font-medium">
              النوع *
            </Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger className="bg-white text-black border-2 border-gray-300">
                <SelectValue placeholder="اختر النوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fish">أسماك</SelectItem>
                <SelectItem value="meat">لحوم</SelectItem>
                <SelectItem value="chicken">دجاج</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-black font-medium">
              الوصف
              <span className="text-gray-600 text-sm mr-2">(اختياري)</span>
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-white text-black border-2 border-gray-300 min-h-[100px] resize-none"
              placeholder="وصف تفصيلي عن المنتج..."
            />
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label className="text-black font-medium">الحالة</Label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={formData.available}
                  onChange={() => setFormData({ ...formData, available: true })}
                  className="w-4 h-4"
                />
                <span className="text-black">متوفر</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={!formData.available}
                  onChange={() => setFormData({ ...formData, available: false })}
                  className="w-4 h-4"
                />
                <span className="text-black">غير متوفر</span>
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
              {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="glass-card border-border/50 hover:bg-accent/50 h-12 px-8"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
