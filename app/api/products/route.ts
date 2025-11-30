import { sql } from '@/lib/db'
import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

// GET - جلب جميع المنتجات
export async function GET() {
    try {
        const products = await sql`
      SELECT * FROM products 
      ORDER BY created_at DESC
    `

        return NextResponse.json(products)
    } catch (error) {
        console.error('Error fetching products:', error)
        return NextResponse.json(
            { error: 'فشل في جلب المنتجات' },
            { status: 500 }
        )
    }
}

// POST - إضافة منتج جديد
export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, price, stock, available, category, image_urls, description } = body

        if (!name || price === undefined || stock === undefined || !category || !image_urls || image_urls.length === 0) {
            return NextResponse.json(
                { error: 'الاسم والسعر والمخزون والنوع والصور مطلوبة' },
                { status: 400 }
            )
        }

        const result = await sql`
      INSERT INTO products (name, price, stock, available, category, image_urls, description)
      VALUES (${name}, ${price}, ${stock}, ${available ?? true}, ${category}, ${image_urls}, ${description || null})
      RETURNING *
    `

        revalidatePath('/')
        return NextResponse.json(result[0], { status: 201 })
    } catch (error) {
        console.error('Error creating product:', error)
        return NextResponse.json(
            { error: 'فشل في إضافة المنتج' },
            { status: 500 }
        )
    }
}
