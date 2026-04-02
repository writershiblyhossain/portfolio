import { getDb } from '@/lib/mongodb';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const db = await getDb();
    const pricing = await db.collection('pricing').find().sort({ tier: 1 }).toArray();
    return NextResponse.json(pricing);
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
    const result = await db.collection('pricing').insertOne(body);
    return NextResponse.json({ ...body, _id: result.insertedId }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
