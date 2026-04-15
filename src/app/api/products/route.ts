import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Product } from '@/types';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const limit = searchParams.get('limit') || '100';

    let sql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_active = 1
    `;
    const params: (string | number)[] = [];

    if (category) {
      sql += ' AND c.slug = ?';
      params.push(category);
    }

    if (featured === 'true') {
      sql += ' AND p.is_featured = 1';
    }

    if (search) {
      sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY p.created_at DESC LIMIT ?';
    params.push(parseInt(limit));

    const products = await query<Product[]>(sql, params);
    
    const parsedProducts = products.map(p => ({
      ...p,
      images: p.images ? JSON.parse(p.images as unknown as string) : []
    }));

    return NextResponse.json(parsedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
