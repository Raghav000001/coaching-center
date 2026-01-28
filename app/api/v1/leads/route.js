import { connectToDatabase } from '@/lib/mongodb';
import { Lead } from '@/lib/lead';

export async function POST(req) {
  try {
    await connectToDatabase();

    const body = await req.json();
    const { parentName, childName, grade, subjects, phone, email, message } = body;

    if (!parentName || !childName || !grade || !phone) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const existingLead = await Lead.findOne({ phone });
    if (existingLead) {
      return new Response(
        JSON.stringify({ error: 'Lead with this phone already exists' }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const lead = new Lead({
      parentName,
      childName,
      grade,
      subjects: subjects || [],
      phone,
      email,
      message,
      status: 'new',
    });

    await lead.save();

    return new Response(
      JSON.stringify({ success: true, lead }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creating lead:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function GET(req) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const grade = searchParams.get('grade');
    const status = searchParams.get('status');

    const query = {};
    if (grade) query.grade = grade;
    if (status) query.status = status;

    const leads = await Lead.find(query).sort({ createdAt: -1 });

    return new Response(
      JSON.stringify({ success: true, leads }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error fetching leads:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
