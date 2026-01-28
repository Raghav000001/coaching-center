'use client';

import { useEffect, useState } from 'react';
import { AdminHeader } from '@/components/admin-header';
import { Users, TrendingUp, Phone, CheckCircle } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    demo: 0,
    enrolled: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch('/api/v1/leads');
        const data = await response.json();

        if (data.leads) {
          const leads = data.leads;
          const statuses = {
            total: leads.length,
            new: leads.filter((l) => l.status === 'new').length,
            contacted: leads.filter((l) => l.status === 'contacted').length,
            demo: leads.filter((l) => l.status === 'demo').length,
            enrolled: leads.filter((l) => l.status === 'enrolled').length,
          };
          setStats(statuses);
        }
      } catch (error) {
        console.error('Error fetching leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const conversionRate =
    stats.total > 0 ? Math.round((stats.enrolled / stats.total) * 100) : 0;

  return (
    <main className="min-h-screen bg-background">
      <AdminHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-foreground/60">Welcome to AcademyHub Admin Panel</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-foreground/60 text-sm font-medium">Total Leads</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <Users className="text-primary" size={24} />
              </div>
            </div>
            <p className="text-xs text-foreground/60 mt-4">All enquiries received</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-foreground/60 text-sm font-medium">Conversion Rate</p>
                <p className="text-3xl font-bold text-foreground mt-2">{conversionRate}%</p>
              </div>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-secondary" size={24} />
              </div>
            </div>
            <p className="text-xs text-foreground/60 mt-4">Enrolled vs Total</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-foreground/60 text-sm font-medium">New Leads</p>
                <p className="text-3xl font-bold text-accent mt-2">{stats.new}</p>
              </div>
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <Phone className="text-accent" size={24} />
              </div>
            </div>
            <p className="text-xs text-foreground/60 mt-4">Awaiting contact</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-foreground/60 text-sm font-medium">Enrolled</p>
                <p className="text-3xl font-bold text-secondary mt-2">{stats.enrolled}</p>
              </div>
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-secondary" size={24} />
              </div>
            </div>
            <p className="text-xs text-foreground/60 mt-4">Active students</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Lead Status Distribution</h2>
            <div className="space-y-4">
              {[
                { label: 'New', value: stats.new, color: 'bg-accent', percentage: (stats.new / stats.total) * 100 || 0 },
                { label: 'Contacted', value: stats.contacted, color: 'bg-primary', percentage: (stats.contacted / stats.total) * 100 || 0 },
                { label: 'Demo Scheduled', value: stats.demo, color: 'bg-secondary', percentage: (stats.demo / stats.total) * 100 || 0 },
                { label: 'Enrolled', value: stats.enrolled, color: 'bg-secondary', percentage: (stats.enrolled / stats.total) * 100 || 0 },
              ].map((status, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-foreground">{status.label}</p>
                    <p className="text-sm font-bold text-foreground">{status.value}</p>
                  </div>
                  <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className={`h-full ${status.color}`}
                      style={{ width: `${Math.min(status.percentage, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Quick Stats</h2>
            <div className="space-y-4">
              <div className="p-4 bg-background rounded-lg border border-border">
                <p className="text-foreground/60 text-sm">Response Rate Target</p>
                <p className="text-2xl font-bold text-primary mt-2">
                  {Math.round((stats.contacted / stats.total) * 100) || 0}%
                </p>
                <p className="text-xs text-foreground/60 mt-2">
                  {stats.contacted} of {stats.total} leads contacted
                </p>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border">
                <p className="text-foreground/60 text-sm">Demo Conversion</p>
                <p className="text-2xl font-bold text-secondary mt-2">
                  {Math.round((stats.demo / stats.total) * 100) || 0}%
                </p>
                <p className="text-xs text-foreground/60 mt-2">
                  {stats.demo} of {stats.total} leads in demo stage
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 p-6 bg-secondary/10 border border-secondary/20 rounded-xl">
          <h3 className="font-bold text-foreground mb-2">Next Steps</h3>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>✓ Review new leads and prioritize contact</li>
            <li>✓ Schedule demo classes for interested parents</li>
            <li>✓ Follow up with "Contacted" leads</li>
            <li>✓ Track and improve conversion rate</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
