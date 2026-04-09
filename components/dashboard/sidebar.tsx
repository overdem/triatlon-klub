'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

const roleNavItems: Record<string, NavItem[]> = {
  yonetici: [
    { href: '/demo/yonetici', label: 'Genel Bakış', icon: '📊' },
    { href: '/demo/yonetici/sporcular', label: 'Sporcular', icon: '🏃' },
    { href: '/demo/yonetici/odemeler', label: 'Ödemeler', icon: '💳' },
    { href: '/demo/yonetici/raporlar', label: 'Raporlar', icon: '📈' },
    { href: '/demo/yonetici/etkinlikler', label: 'Etkinlikler', icon: '📅' },
    { href: '/demo/yonetici/duyurular', label: 'Duyurular', icon: '📢' },
    { href: '/demo/yonetici/ayarlar', label: 'Ayarlar', icon: '⚙️' },
  ],
  antrenor: [
    { href: '/demo/antrenor', label: 'Genel Bakış', icon: '📊' },
    { href: '/demo/antrenor/sporcularim', label: 'Sporcularım', icon: '🏃' },
    { href: '/demo/antrenor/antrenmanlar', label: 'Antrenmanlar', icon: '🏋️' },
    { href: '/demo/antrenor/yoklama', label: 'Yoklama', icon: '✅' },
    { href: '/demo/antrenor/raporlar', label: 'Raporlar', icon: '📈' },
    { href: '/demo/antrenor/mesajlar', label: 'Mesajlar', icon: '💬' },
  ],
  sporcu: [
    { href: '/demo/sporcu', label: 'Genel Bakış', icon: '📊' },
    { href: '/demo/sporcu/antrenmanlarim', label: 'Antrenmanlarım', icon: '🏋️' },
    { href: '/demo/sporcu/performans', label: 'Performans', icon: '📈' },
    { href: '/demo/sporcu/takvim', label: 'Takvim', icon: '📅' },
    { href: '/demo/sporcu/etkinlikler', label: 'Etkinlikler', icon: '🏆' },
  ],
  veli: [
    { href: '/demo/veli', label: 'Genel Bakış', icon: '📊' },
    { href: '/demo/veli/cocugum', label: 'Çocuğum', icon: '🏃' },
    { href: '/demo/veli/odemeler', label: 'Ödemeler', icon: '💳' },
    { href: '/demo/veli/mesajlar', label: 'Mesajlar', icon: '💬' },
    { href: '/demo/veli/etkinlikler', label: 'Etkinlikler', icon: '📅' },
    { href: '/demo/veli/galeri', label: 'Galeri', icon: '📷' },
  ],
};

const roleLabels: Record<string, { title: string; subtitle: string; color: string }> = {
  yonetici: { title: 'Kulüp Yöneticisi', subtitle: 'Admin Paneli', color: 'bg-primary-600' },
  antrenor: { title: 'Antrenör', subtitle: 'Antrenör Paneli', color: 'bg-green-600' },
  sporcu: { title: 'Sporcu', subtitle: 'Sporcu Paneli', color: 'bg-purple-600' },
  veli: { title: 'Veli', subtitle: 'Veli Paneli', color: 'bg-orange-500' },
};

interface SidebarProps {
  role: string;
  userName?: string;
}

export function Sidebar({ role, userName = 'Demo Kullanıcı' }: SidebarProps) {
  const pathname = usePathname();
  const navItems = roleNavItems[role] ?? [];
  const roleInfo = roleLabels[role] ?? { title: role, subtitle: '', color: 'bg-gray-600' };

  return (
    <aside className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Logo + Brand */}
      <div className={cn('px-4 py-5', roleInfo.color)}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">Triatlon Kulüp</p>
            <p className="text-white/70 text-xs">{roleInfo.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Ana menü">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors touch-target',
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="text-base" aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Role switcher for demo */}
      <div className="border-t border-gray-200 px-3 py-3">
        <p className="text-xs text-gray-400 px-2 mb-2 font-medium uppercase tracking-wider">Demo Roller</p>
        <div className="space-y-1">
          {Object.entries(roleLabels).map(([r, info]) => (
            <Link
              key={r}
              href={`/demo/${r}`}
              className={cn(
                'flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors',
                role === r
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              )}
            >
              <div className={cn('w-2 h-2 rounded-full', info.color)} />
              {info.title}
            </Link>
          ))}
        </div>
      </div>

      {/* User */}
      <div className="border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold', roleInfo.color)}>
            {userName.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{userName}</p>
            <p className="text-xs text-gray-500">{roleInfo.title}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
