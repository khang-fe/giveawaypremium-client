// src/components/layout/Header.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// import logoWhite from '@/public/images/logo-header-white.png';
// import giveawayText from '@/public/images/giveaway-text.png';

const navItems = [
  { label: 'Về chúng tôi', href: '/gioithieu' },
  { label: 'Ký gửi', href: '/kygui' },
  { label: 'Mua sắm', href: '/muasam' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Ẩn header ở các trang đặc biệt nếu cần
  if (pathname === '/admin' || pathname === '/monitor') return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-lg transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-4 hover:opacity-90 transition"
        >
          {/* <Image
            src={logoWhite}
            alt="Logo"
            width={48}
            height={48}
            className="object-contain"
          />
          <Image
            src={giveawayText}
            alt="Giveaway Premium"
            width={180}
            height={40}
            className="hidden md:block object-contain"
          /> */}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-white text-lg font-medium relative transition-all hover:text-gray-300',
                pathname === item.href && 'text-white'
              )}
            >
              {item.label}
              {pathname === item.href && (
                <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-white" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
            >
              <Menu className="h-8 w-8" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full bg-gradient-to-b from-black to-gray-900 border-l-0"
          >
            <div className="flex flex-col items-center justify-center h-full gap-12">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'text-5xl font-bold transition-all hover:text-gray-400',
                    pathname === item.href ? 'text-white' : 'text-white/70'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
