import { sql } from '@/lib/db'
import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = Number(idStr)
    const result = await sql`SELECT * FROM products WHERE id = ${id}`
    if (!result || result.length === 0) {
      return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 })
    }
    return NextResponse.json(result[0])
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json({ error: 'فشل في جلب المنتج' }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = Number(idStr)
    const body = await request.json()
    const { name, price, stock, available, category, image_urls, description } = body

    if (!name || price === undefined || stock === undefined || !category) {
      return NextResponse.json({ error: 'الاسم والسعر والمخزون والنوع مطلوبة' }, { status: 400 })
    }

    const result = await sql`
      UPDATE products
      SET name = ${name}, price = ${price}, stock = ${stock}, available = ${available}, category = ${category}, image_urls = ${image_urls || []}, description = ${description || null}
      WHERE id = ${id}
      RETURNING *
    `

    revalidatePath('/')
    return NextResponse.json(result[0])
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json({ error: 'فشل في تعديل المنتج' }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = Number(idStr)
    const body = await request.json()
    // expected body: { available: boolean }
    const { available } = body
    if (available === undefined) {
      return NextResponse.json({ error: 'حالة التوفر مطلوبة' }, { status: 400 })
    }

    const result = await sql`
      UPDATE products
      SET available = ${available}
      WHERE id = ${id}
      RETURNING *
    `

    return NextResponse.json(result[0])
  } catch (error) {
    console.error('Error toggling availability:', error)
    return NextResponse.json({ error: 'فشل في تغيير حالة التوفر' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idStr } = await params
    const id = Number(idStr)
    await sql`DELETE FROM products WHERE id = ${id}`
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json({ error: 'فشل في حذف المنتج' }, { status: 500 })
  }
}
