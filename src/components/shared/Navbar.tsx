'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs">RS</div>
        <span>RAYSCRIBE</span>
      </Link>
      
      <div className="flex items-center gap-4">
        {!isDashboard ? (
          <>
            <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 hidden md:block">How it works</Link>
            <Link href="/dashboard">
              <Button size="sm">Launch App</Button>
            </Link>
          </>
        ) : (
          <Link href="/">
            <Button variant="ghost" size="sm">Exit Workspace</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}