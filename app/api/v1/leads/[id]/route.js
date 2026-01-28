import { connectToDatabase } from '@/lib/mongodb';
import { Lead } from '@/lib/lead';
import { Types } from 'mongoose';

export async function GET(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params;

    if (!Types.ObjectId.isValid(id)) {
      return new Response(
        JSON.stringify({ error: 'Invalid lead ID' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const lead = await Lead.findById(id);

    if (!lead) {
      return new Response(
        JSON.stringify({ error: 'Lead not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, lead }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error fetching lead:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function PUT(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params;

    if (!Types.ObjectId.isValid(id)) {
      return new Response(
        JSON.stringify({ error: 'Invalid lead ID' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();
    const { status, note } = body;

    const lead = await Lead.findById(id);

    if (!lead) {
      return new Response(
        JSON.stringify({ error: 'Lead not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (status && ['new', 'contacted', 'demo', 'enrolled', 'not_interested'].includes(status)) {
      lead.status = status;
    }

    if (note) {
      lead.notes.push({ text: note, addedAt: new Date() });
    }

    lead.updatedAt = new Date();
    await lead.save();

    return new Response(
      JSON.stringify({ success: true, lead }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error updating lead:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectToDatabase();

    const { id } = await params;

    if (!Types.ObjectId.isValid(id)) {
      return new Response(
        JSON.stringify({ error: 'Invalid lead ID' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) {
      return new Response(
        JSON.stringify({ error: 'Lead not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Lead deleted' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error deleting lead:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
