import { getDb } from '@/lib/mongodb';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

const defaults = {
  siteTitle: 'SHIBLY HOSSAIN',
  tagline: 'Visual Architect & Graphic Designer',
  bio: 'Multidisciplinary graphic designer focusing on the intersection of typography and digital experience.',
  email: 'shibly@curatorstudio.com',
  instagram: '', behance: '', dribbble: '', linkedin: '',
  heroHeadline: 'CRAFTING DIGITAL ARTIFACTS.',
  heroSubtext: 'An editorial-first approach to brand identity and high-end digital experiences for the next generation of cultural leaders.',
  aboutText: 'I am a graphic designer with a passion for creating visually stunning and meaningful experiences. My work spans brand identity, digital design, and motion graphics.',
  yearsExp: '5+', projectsDone: '120+', happyClients: '80+',
};

export async function GET() {
  try {
    const db = await getDb();
    let settings = await db.collection('settings').findOne({});
    if (!settings) {
      await db.collection('settings').insertOne(defaults);
      settings = defaults;
    }
    return NextResponse.json(settings);
  } catch {
    // Return defaults if DB not connected
    return NextResponse.json(defaults);
  }
}

export async function PUT(req) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const db = await getDb();
    const body = await req.json();
    const { _id, ...update } = body;
    const existing = await db.collection('settings').findOne({});
    if (!existing) {
      await db.collection('settings').insertOne(update);
    } else {
      await db.collection('settings').updateOne({}, { $set: update });
    }
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
