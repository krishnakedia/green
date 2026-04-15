import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { Feature } from '@/types';

export async function GET() {
  try {
    const settingsSql = 'SELECT key_name, value FROM settings';
    const settings = await query<{ key_name: string; value: string }[]>(settingsSql);
    
    const settingsObj: Record<string, string> = {};
    settings.forEach(({ key_name, value }) => {
      settingsObj[key_name] = value;
    });

    const featuresSql = 'SELECT * FROM features WHERE is_active = 1 ORDER BY display_order';
    const features = await query<Feature[]>(featuresSql);

    return NextResponse.json({ ...settingsObj, features });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}
