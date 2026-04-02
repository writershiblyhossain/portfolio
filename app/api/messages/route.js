import { getDb } from '@/lib/mongodb';
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const db = await getDb();
    const messages = await db.collection('messages').find().sort({ createdAt: -1 }).toArray();
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  try {
    const db = await getDb();
    const body = await req.json();
    const doc = { ...body, read: false, createdAt: new Date() };
    const result = await db.collection('messages').insertOne(doc);
    return NextResponse.json({ ...doc, _id: result.insertedId }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
