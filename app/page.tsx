import { FishCard } from "@/components/fish-card"
import { OceanBackground } from "@/components/ocean-background"
import { sql } from "@/lib/db"

export const dynamic = "force-dynamic"

export default async function Home() {
  const rows = await sql`SELECT * FROM products ORDER BY created_at DESC`
  const products = (rows || []).map((r: any) => ({
    id: r.id,
    name: r.name,
    nameEn: r.name_en || r.nameEn || '',
    description: r.description || '',
    price: String(r.price),
    image: (r.image_urls && Array.isArray(r.image_urls)) ? r.image_urls[0] : r.image_url || '',
    images: (r.image_urls && Array.isArray(r.image_urls)) ? r.image_urls : [],
    available: r.available,
    stock: r.stock,
    category: r.category || 'fish',
    weight: r.weight || '1 كجم',
  }))

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* خلفية ثلاثية الأبعاد */}
      <OceanBackground />

      {/* المحتوى */}
      <div className="relative z-10">
        {/* القسم الترويجي */}
        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 text-balance">
              أسماك، لحوم ودجاج طازجة من المصدر مباشرة
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto text-pretty">
              نقدم لكم أجود أنواع الأسماك واللحوم والدجاج الطازجة بجودة عالية وأسعار منافسة
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
              <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 rounded-full">
                <span className="text-sm sm:text-base text-foreground font-semibold">🐟 طازجة يومياً</span>
              </div>
              <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 rounded-full">
                <span className="text-sm sm:text-base text-foreground font-semibold">🚚 توصيل سريع</span>
              </div>
              <div className="glass-card px-4 sm:px-6 py-2 sm:py-3 rounded-full">
                <span className="text-sm sm:text-base text-foreground font-semibold">✨ جودة مضمونة</span>
              </div>
            </div>
          </div>
        </section>

        {/* قسم المنتجات */}
        <section className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* قسم الأسماك */}
          <div className="mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              🐟 أسماك
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              {products.filter((p) => (p as any).category === 'fish').map((fish) => (
                <FishCard key={fish.id} fish={fish} />
              ))}
            </div>
          </div>

          {/* قسم اللحوم */}
          <div className="mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              🍖 لحوم
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              {products.filter((p) => (p as any).category === 'meat').map((fish) => (
                <FishCard key={fish.id} fish={fish} />
              ))}
            </div>
          </div>

          {/* قسم الدجاج */}
          <div className="mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              🍗 دجاج
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
              {products.filter((p) => (p as any).category === 'chicken').map((fish) => (
                <FishCard key={fish.id} fish={fish} />
              ))}
            </div>
          </div>
        </section>

        {/* الفوتر */}
        <footer className="glass-card m-3 sm:m-4 rounded-2xl mt-12 sm:mt-16">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="text-center">
              <p className="text-sm sm:text-base text-muted-foreground">
                © 2025 متجر الأسماك واللحوم والدجاج - جميع الحقوق محفوظة
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">أسماك، لحوم ودجاج طازجة بجودة استثنائية 🐟🍖🍗</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
