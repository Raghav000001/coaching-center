'use client';

import { useEffect, useState } from 'react';
import { AdminHeader } from '@/components/admin-header';
import { ArrowLeft, Phone, Mail, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';

const statusOptions = ['new', 'contacted', 'demo', 'enrolled', 'not_interested'];

export default function LeadDetail({ params }) {
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newNote, setNewNote] = useState('');
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [id, setId] = useState(null);

  useEffect(() => {
    const getParams = async () => {
      const { id: paramId } = await params;
      setId(paramId);
    };
    getParams();
  }, [params]);

  useEffect(() => {
    if (!id) return;

    const fetchLead = async () => {
      try {
        const response = await fetch(`/api/v1/leads/${id}`);
        const data = await response.json();
        if (data.lead) {
          setLead(data.lead);
        }
      } catch (error) {
        console.error('Error fetching lead:', error);
        setError('Failed to load lead details');
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    if (!id) return;
    setUpdating(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`/api/v1/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.lead) {
        setLead(data.lead);
        setSuccess('Status updated successfully');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      setError('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim() || !id) return;

    setUpdating(true);
    setError('');

    try {
      const response = await fetch(`/api/v1/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note: newNote }),
      });

      const data = await response.json();
      if (data.lead) {
        setLead(data.lead);
        setNewNote('');
        setSuccess('Note added successfully');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (error) {
      console.error('Error adding note:', error);
      setError('Failed to add note');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <AdminHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-foreground/60">Loading lead details...</p>
        </div>
      </main>
    );
  }

  if (!lead) {
    return (
      <main className="min-h-screen bg-background">
        <AdminHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-foreground/60">Lead not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <AdminHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/admin/leads" className="inline-flex items-center gap-2 text-primary mb-6 hover:text-primary/80">
          <ArrowLeft size={20} />
          Back to Leads
        </Link>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6 text-red-800">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg mb-6 text-green-800">
            {success}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-xl p-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">{lead.parentName}</h1>
              <p className="text-foreground/60 mb-6">Parent of {lead.childName}</p>

              <div className="grid md:grid-cols-2 gap-6 py-6 border-t border-b border-border">
                <div>
                  <p className="text-foreground/60 text-sm mb-2">Child Name</p>
                  <p className="font-semibold text-foreground">{lead.childName}</p>
                </div>
                <div>
                  <p className="text-foreground/60 text-sm mb-2">Grade</p>
                  <p className="font-semibold text-foreground">{lead.grade}</p>
                </div>
                <div>
                  <p className="text-foreground/60 text-sm mb-2">Phone</p>
                  <a href={`tel:${lead.phone}`} className="text-primary font-semibold hover:text-primary/80 flex items-center gap-2">
                    <Phone size={18} />
                    {lead.phone}
                  </a>
                </div>
                <div>
                  <p className="text-foreground/60 text-sm mb-2">Email</p>
                  {lead.email ? (
                    <a href={`mailto:${lead.email}`} className="text-primary font-semibold hover:text-primary/80 flex items-center gap-2">
                      <Mail size={18} />
                      {lead.email}
                    </a>
                  ) : (
                    <p className="text-foreground/60">Not provided</p>
                  )}
                </div>
              </div>

              {lead.subjects && lead.subjects.length > 0 && (
                <div className="py-6">
                  <p className="text-foreground/60 text-sm mb-3">Interested Subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {lead.subjects.map((subject, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {lead.message && (
                <div className="py-6 border-t border-border">
                  <p className="text-foreground/60 text-sm mb-2">Message</p>
                  <p className="text-foreground">{lead.message}</p>
                </div>
              )}

              <div className="py-4 text-xs text-foreground/60">
                <p>Created: {new Date(lead.createdAt).toLocaleString()}</p>
                <p>Last Updated: {new Date(lead.updatedAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Notes & Follow-up</h2>

              <form onSubmit={handleAddNote} className="mb-6 space-y-3">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note about this lead (call remarks, interests, etc.)..."
                  rows="3"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={updating || !newNote.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus size={20} />
                  Add Note
                </button>
              </form>

              <div className="space-y-3">
                {lead.notes && lead.notes.length > 0 ? (
                  lead.notes.map((note, idx) => (
                    <div key={idx} className="p-4 bg-background rounded-lg border border-border">
                      <p className="text-foreground">{note.text}</p>
                      <p className="text-xs text-foreground/60 mt-2">
                        {new Date(note.addedAt).toLocaleString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-foreground/60">No notes yet</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-4">Lead Status</h3>

              <div className="space-y-2">
                {statusOptions.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    disabled={updating}
                    className={`w-full px-4 py-3 rounded-lg font-semibold transition-colors text-left ${
                      lead.status === status
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background border border-border text-foreground hover:bg-muted'
                    } ${updating ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6">
              <h3 className="font-bold text-foreground mb-4">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-foreground/60">Enquiry Age</p>
                  <p className="font-semibold text-foreground">
                    {Math.floor((Date.now() - new Date(lead.createdAt)) / (1000 * 60 * 60 * 24))} days
                  </p>
                </div>
                <div>
                  <p className="text-foreground/60">Current Status</p>
                  <p className="font-semibold text-foreground capitalize">{lead.status}</p>
                </div>
                <div>
                  <p className="text-foreground/60">Notes Count</p>
                  <p className="font-semibold text-foreground">{lead.notes?.length || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
