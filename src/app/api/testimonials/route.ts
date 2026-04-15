import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Testimonial } from '@/types';

export async function GET() {
  try {
    const sql = 'SELECT * FROM testimonials WHERE is_active = 1 ORDER BY created_at DESC';
    const testimonials = await query<Testimonial[]>(sql);
    return NextResponse.json(testimonials);
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}
