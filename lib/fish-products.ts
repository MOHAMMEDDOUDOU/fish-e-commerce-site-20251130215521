export interface FishProduct {
  id: number
  name: string
  nameEn: string
  description: string
  price: string
  image: string
  weight: string
  available?: boolean
  stock?: number
  category?: string
}

export const fishProducts: FishProduct[] = []

export const deliveryAreas = [
  { name: "السيب", price: 5 },
  { name: "مطرح", price: 3 },
  { name: "الخوض", price: 4 },
  { name: "بركاء", price: 7 },
  { name: "مسقط", price: 3 },
  { name: "الموالح", price: 6 },
  { name: "الغبرة", price: 4 },
  { name: "العذيبة", price: 4 },
]
