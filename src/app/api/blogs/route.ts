import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Blog } from '@/types';

export async function GET() {
  try {
    const sql = 'SELECT * FROM blogs WHERE is_active = 1 ORDER BY created_at DESC LIMIT 10';
    const blogs = await query<Blog[]>(sql);
    
    const parsedBlogs = blogs.map(b => ({
      ...b,
      tags: b.tags ? JSON.parse(b.tags as unknown as string) : []
    }));

    return NextResponse.json(parsedBlogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}
