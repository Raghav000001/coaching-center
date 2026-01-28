'use client';

import { useEffect, useState } from 'react';
import { AdminHeader } from '@/components/admin-header';
import { Search, Download, Phone, MessageCircle } from 'lucide-react';

const statusColors = {
  new: 'bg-accent/20 text-accent border-accent/30',
  contacted: 'bg-primary/20 text-primary border-primary/30',
  demo: 'bg-secondary/20 text-secondary border-secondary/30',
  enrolled: 'bg-secondary/20 text-secondary border-secondary/30',
  not_interested: 'bg-foreground/10 text-foreground/60 border-foreground/20',
};

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch('/api/v1/leads');
        const data = await response.json();
        if (data.leads) {
          setLeads(data.leads);
        }
      } catch (error) {
        console.error('Error fetching leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  useEffect(() => {
    let filtered = leads;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (lead) =>
          lead.parentName.toLowerCase().includes(term) ||
          lead.childName.toLowerCase().includes(term) ||
          lead.phone.includes(term)
      );
    }

    if (filterGrade) {
      filtered = filtered.filter((lead) => lead.grade === filterGrade);
    }

    if (filterStatus) {
      filtered = filtered.filter((lead) => lead.status === filterStatus);
    }

    setFilteredLeads(filtered);
  }, [leads, searchTerm, filterGrade, filterStatus]);

  const exportToCSV = () => {
    const headers = ['Parent Name', 'Child Name', 'Grade', 'Phone', 'Email', 'Status', 'Date'];
    const rows = leads.map((lead) => [
      lead.parentName,
      lead.childName,
      lead.grade,
      lead.phone,
      lead.email || '-',
      lead.status,
      new Date(lead.createdAt).toLocaleDateString(),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leads.csv';
    a.click();
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <AdminHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-foreground/60">Loading leads...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <AdminHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex justify-between items-start gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Leads Management</h1>
            <p className="text-foreground/60">Total leads: {filteredLeads.length}</p>
          </div>
          <button
            onClick={exportToCSV}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            <Download size={20} />
            Export CSV
          </button>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-foreground/40" />
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <select
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">All Grades</option>
              {['UKG', 'LKG', 'KG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'].map(
                (grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                )
              )}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="demo">Demo</option>
              <option value="enrolled">Enrolled</option>
              <option value="not_interested">Not Interested</option>
            </select>

            <button
              onClick={() => {
                setSearchTerm('');
                setFilterGrade('');
                setFilterStatus('');
              }}
              className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 font-semibold text-foreground">Parent</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Child</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Grade</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Phone</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Date</th>
                <th className="text-left px-4 py-3 font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead._id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-4 py-3 text-foreground font-medium">{lead.parentName}</td>
                  <td className="px-4 py-3 text-foreground">{lead.childName}</td>
                  <td className="px-4 py-3 text-foreground text-sm">{lead.grade}</td>
                  <td className="px-4 py-3 text-foreground">{lead.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[lead.status]}`}>
                      {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground/60 text-sm">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <a href={`/admin/leads/${lead._id}`} className="text-primary font-semibold hover:text-primary/80">
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <p className="text-foreground/60">No leads found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
