'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#ozellikler', label: 'Özellikler' },
  { href: '#nasil-calisir', label: 'Nasıl Çalışır?' },
  { href: '#fiyatlandirma', label: 'Fiyatlandırma' },
  { href: '#iletisim', label: 'İletişim' },
];

const demoLinks = [
  { href: '/demo/yonetici', label: 'Yönetici Demo', color: 'text-primary-600' },
  { href: '/demo/antrenor', label: 'Antrenör Demo', color: 'text-green-600' },
  { href: '/demo/sporcu', label: 'Sporcu Demo', color: 'text-purple-600' },
  { href: '/demo/veli', label: 'Veli Demo', color: 'text-orange-500' },
];

export function LandingNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoDropdown, setDemoDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Ana navigasyon">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
              T
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-gray-900 text-sm leading-tight">Triatlon Kulüp</p>
              <p className="text-xs text-gray-500">Yönetim Sistemi</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* Demo dropdown */}
            <div className="relative">
              <button
                onClick={() => setDemoDropdown(!demoDropdown)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Demo Gör
                <svg className={cn('w-4 h-4 transition-transform', demoDropdown && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {demoDropdown && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-200 shadow-lg py-1 z-50">
                  {demoLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn('block px-4 py-2.5 text-sm font-medium hover:bg-gray-50', link.color)}
                      onClick={() => setDemoDropdown(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/giris"
              className="text-sm font-medium text-gray-700 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Giriş Yap
            </Link>
            <Link
              href="/kayit"
              className="text-sm font-semibold text-white bg-primary-600 px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
            >
              Ücretsiz Dene
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 touch-target"
            aria-expanded={mobileOpen}
            aria-label="Menüyü aç/kapat"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 space-y-1">
              <p className="px-3 text-xs text-gray-400 font-medium uppercase tracking-wider pb-1">Demo</p>
              {demoLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn('block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-gray-50', link.color)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2 px-3">
              <Link href="/giris" className="w-full text-center py-2.5 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50">
                Giriş Yap
              </Link>
              <Link href="/kayit" className="w-full text-center py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700">
                Ücretsiz Dene
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
