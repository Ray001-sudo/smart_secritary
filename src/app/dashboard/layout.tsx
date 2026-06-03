import React from "react";
import Link from "next/link";
import { LayoutDashboard, FileText, Settings, History } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold text-blue-600 italic">RayScribe</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavItem href="/dashboard/history" icon={<History size={20} />} label="Recent Scans" />
          <NavItem href="/dashboard/templates" icon={<FileText size={20} />} label="Legal Templates" />
          <NavItem href="/dashboard/settings" icon={<Settings size={20} />} label="Settings" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8">
          <h1 className="font-semibold text-slate-700">RayScribe Workspace</h1>
          <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200" />
        </header>
        <div className="p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all">
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}