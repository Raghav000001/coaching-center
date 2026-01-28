'use client';

import Link from 'next/link';
import { LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export function AdminHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-primary text-primary-foreground border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/admin" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-sm">AH</span>
            </div>
            <span>Admin Panel</span>
          </Link>

          <nav className="hidden md:flex gap-8">
            <Link
              href="/admin"
              className="hover:text-primary-foreground/80 transition-colors font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/leads"
              className="hover:text-primary-foreground/80 transition-colors font-medium"
            >
              Leads
            </Link>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-primary/80 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="/admin" className="px-4 py-2 hover:bg-primary/80 rounded-lg transition-colors">
              Dashboard
            </Link>
            <Link
              href="/admin/leads"
              className="px-4 py-2 hover:bg-primary/80 rounded-lg transition-colors"
            >
              Leads
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
