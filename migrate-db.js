const { neon } = require('@neondatabase/serverless');

const sql = neon(process.env.DATABASE_URL);

async function migrate() {
  try {
    console.log('بدء التحديث...');
    
    // حذف العمود القديم
    await sql`ALTER TABLE products DROP COLUMN IF EXISTS image_url`;
    console.log('✅ تم حذف العمود القديم');
    
    // إضافة العمود الجديد
    await sql`ALTER TABLE products ADD COLUMN IF NOT EXISTS image_urls TEXT[] DEFAULT ARRAY[]::TEXT[]`;
    console.log('✅ تم إضافة العمود الجديد');
    
    console.log('✅ تم التحديث بنجاح!');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطأ:', error.message);
    process.exit(1);
  }
}

migrate();
