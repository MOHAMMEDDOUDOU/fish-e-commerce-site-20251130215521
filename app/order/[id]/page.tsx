import { sql } from "@/lib/db"
import { OrderForm } from "@/components/order-form"
import { ArrowRight } from "lucide-react"
import { notFound } from "next/navigation"
import Link from "next/link"

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const qid = Number.parseInt(id)
  const rows = await sql`SELECT * FROM products WHERE id = ${qid}`
  const product = rows && rows.length > 0 ? rows[0] : null

  if (!product) {
    notFound()
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-ocean">
      {/* خلفية بحر مع blur */}
      <div className="absolute inset-0 bg-[url('/ocean-waves-blue-sea-water-underwater.jpg')] bg-cover bg-center"></div>
      <div className="absolute inset-0 backdrop-blur-2xl bg-background/80"></div>

      <div className="relative z-10 min-h-screen py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6 hover:shadow-lg transition-all"
          >
            <ArrowRight className="h-4 w-4" />
            <span className="text-sm font-medium">العودة للرئيسية</span>
          </Link>

          <div className="glass-card rounded-3xl overflow-hidden p-6 sm:p-8 md:p-10">
            <OrderForm product={product} />
          </div>
        </div>
      </div>
    </main>
  )
}
