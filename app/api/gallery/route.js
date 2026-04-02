import { getDb } from '@/lib/mongodb';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const db = await getDb();
    const items = await db.collection('gallery').find().sort({ order: 1, createdAt: -1 }).toArray();
    return NextResponse.json(items);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const db = await getDb();
    const body = await req.json();
    const doc = { ...body, createdAt: new Date() };
    const result = await db.collection('gallery').insertOne(doc);
    return NextResponse.json({ ...doc, _id: result.insertedId }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
