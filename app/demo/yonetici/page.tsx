import type { Metadata } from 'next';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { PaymentStatusBadge, LevelBadge } from '@/components/ui/badge';
import { mockAthletes, mockPayments, mockMonthlyRevenue, mockAdminStats } from '@/lib/mock-data';
import { formatCurrency, formatShortDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Yönetici Paneli' };

export default function AdminDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Yönetici Paneli</h1>
          <p className="text-sm text-gray-500 mt-0.5">9 Nisan 2026 · Nisan 2026 özeti</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5">
          <span className="text-yellow-600 text-xs font-medium">Demo Modu</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          label="Aktif Sporcu"
          value={mockAdminStats.activeAthletes}
          icon="🏃"
          change={5}
          changeLabel="geçen aya göre"
          accentColor="text-primary-600 bg-primary-50"
        />
        <StatCard
          label="Aylık Gelir"
          value={formatCurrency(mockAdminStats.monthlyRevenue)}
          icon="💰"
          change={2.8}
          changeLabel="geçen aya göre"
          accentColor="text-green-600 bg-green-50"
        />
        <StatCard
          label="Tahsilat Oranı"
          value={`%${mockAdminStats.paymentRate}`}
          icon="✅"
          change={1.5}
          changeLabel="geçen aya göre"
          accentColor="text-success bg-success-light"
        />
        <StatCard
          label="Gecikmiş Aidat"
          value={mockAdminStats.overdueCount}
          icon="⚠️"
          change={-12}
          changeLabel="geçen aya göre"
          accentColor="text-danger bg-danger-light"
        />
      </div>

      {/* Revenue chart + payment table */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Revenue bars */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Aylık Gelir Trendi</CardTitle>
            <span className="text-xs text-gray-400">Son 7 ay</span>
          </CardHeader>
          <div className="space-y-2">
            {mockMonthlyRevenue.map((item) => {
              const max = Math.max(...mockMonthlyRevenue.map((m) => m.amount));
              const pct = Math.round((item.amount / max) * 100);
              return (
                <div key={item.month} className="flex items-center gap-3">
                  <span className="w-8 text-xs text-gray-500 text-right shrink-0">{item.month}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full flex items-center justify-end pr-2 transition-all"
                      style={{ width: `${pct}%` }}
                    >
                      <span className="text-white text-xs font-medium">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Beklenen gelir: {formatCurrency(mockAdminStats.expectedRevenue)}</span>
            <span className="text-success font-medium">Hedefin %94&apos;ü tamamlandı</span>
          </div>
        </Card>

        {/* Quick stats */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Kulüp Özeti</CardTitle>
          </CardHeader>
          <div className="space-y-4">
            {[
              { label: 'Toplam Sporcu', value: mockAdminStats.totalAthletes, icon: '🏃', color: 'bg-primary-50 text-primary-600' },
              { label: 'Aktif Sporcu', value: mockAdminStats.activeAthletes, icon: '✅', color: 'bg-green-50 text-green-600' },
              { label: 'Antrenör', value: mockAdminStats.totalCoaches, icon: '🎯', color: 'bg-purple-50 text-purple-600' },
              { label: 'Yaklaşan Etkinlik', value: mockAdminStats.upcomingEvents, icon: '📅', color: 'bg-orange-50 text-orange-600' },
              { label: 'Gecikmiş Aidat', value: mockAdminStats.overdueCount, icon: '⚠️', color: 'bg-red-50 text-red-600' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base ${item.color}`}>
                  {item.icon}
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="font-bold text-gray-900">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Payment table */}
      <Card noPadding>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <CardTitle>Son Aidat Durumu</CardTitle>
          <button className="text-xs text-primary-600 font-medium hover:text-primary-700">
            Tümünü Gör →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
              <tr>
                <th className="text-left px-5 py-3">Sporcu</th>
                <th className="text-left px-5 py-3 hidden sm:table-cell">Son Ödeme</th>
                <th className="text-right px-5 py-3">Tutar</th>
                <th className="text-center px-5 py-3">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={payment.athleteInitials} size="sm" />
                      <span className="text-sm font-medium text-gray-900">{payment.athleteName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 hidden sm:table-cell text-sm text-gray-500">
                    {formatShortDate(payment.dueDate)}
                  </td>
                  <td className="px-5 py-3 text-right text-sm font-semibold text-gray-900">
                    {formatCurrency(payment.amount)}
                  </td>
                  <td className="px-5 py-3 text-center">
                    <PaymentStatusBadge status={payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Athletes table */}
      <Card noPadding>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <CardTitle>Sporcular</CardTitle>
          <button className="text-xs text-primary-600 font-medium hover:text-primary-700">
            Tümünü Gör →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
              <tr>
                <th className="text-left px-5 py-3">Sporcu</th>
                <th className="text-left px-5 py-3 hidden md:table-cell">Seviye</th>
                <th className="text-right px-5 py-3 hidden sm:table-cell">Katılım</th>
                <th className="text-right px-5 py-3 hidden lg:table-cell">Performans</th>
                <th className="text-center px-5 py-3">Aidat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockAthletes.map((athlete) => (
                <tr key={athlete.id} className="hover:bg-gray-50/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={athlete.avatarInitials} color={athlete.color} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{athlete.name}</p>
                        <p className="text-xs text-gray-400">{athlete.age} yaş</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 hidden md:table-cell">
                    <LevelBadge level={athlete.level} />
                  </td>
                  <td className="px-5 py-3 hidden sm:table-cell text-right">
                    <span className="text-sm font-medium text-gray-900">%{athlete.stats.attendanceRate}</span>
                  </td>
                  <td className="px-5 py-3 hidden lg:table-cell text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 bg-gray-100 rounded-full h-1.5">
                        <div
                          className="h-1.5 bg-primary-500 rounded-full"
                          style={{ width: `${athlete.stats.performance}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{athlete.stats.performance}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-center">
                    <PaymentStatusBadge status={athlete.payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
