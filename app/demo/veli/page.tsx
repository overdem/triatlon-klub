import type { Metadata } from 'next';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { PaymentStatusBadge } from '@/components/ui/badge';
import { mockAthletes, mockWorkouts, mockEvents, mockNotifications, mockPayments } from '@/lib/mock-data';
import { formatCurrency, formatShortDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: 'Veli Paneli' };

const athlete = mockAthletes[1]; // Zeynep Kaya
const parentPayments = mockPayments.filter((p) => p.athleteName === 'Zeynep Kaya');

const messages = [
  {
    id: '1',
    from: 'Murat Yıldız (Antrenör)',
    text: 'Zeynep bu hafta çok iyi bir ilerleme kaydetti! Yüzme tekniği belirgin şekilde gelişiyor.',
    time: 'Dün 18:30',
    fromCoach: true,
  },
  {
    id: '2',
    from: 'Siz',
    text: 'Teşekkürler! Cumartesi antrenmanı saat kaçta başlıyor?',
    time: 'Dün 19:15',
    fromCoach: false,
  },
  {
    id: '3',
    from: 'Murat Yıldız (Antrenör)',
    text: 'Cumartesi sabah 09:00\'da başlıyoruz. Havuz antrenmanı, 90 dakika.',
    time: 'Dün 20:00',
    fromCoach: true,
  },
];

const eventTypeConfig = {
  race: { label: 'Yarış', icon: '🏆', color: 'text-yellow-700 bg-yellow-50' },
  camp: { label: 'Kamp', icon: '⛺', color: 'text-blue-700 bg-blue-50' },
  meeting: { label: 'Toplantı', icon: '📋', color: 'text-gray-700 bg-gray-50' },
  social: { label: 'Sosyal', icon: '🎉', color: 'text-pink-700 bg-pink-50' },
};

export default function ParentDashboard() {
  const upcomingWorkout = mockWorkouts.find((w) => !w.completed);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Veli Paneli</h1>
          <p className="text-sm text-gray-500 mt-0.5">Ahmet Veli · 9 Nisan 2026</p>
        </div>
        <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-lg px-3 py-1.5">
          <span className="text-orange-600 text-xs font-medium">Demo Modu</span>
        </div>
      </div>

      {/* Child card */}
      <Card className="border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-4">
          <Avatar initials={athlete.avatarInitials} color={athlete.color} size="lg" />
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-gray-900">{athlete.name}</h2>
            <p className="text-sm text-gray-500">{athlete.age} yaş · Orta Seviye · Antrenör: {athlete.coach}</p>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="text-xs text-gray-600 flex items-center gap-1">
                <span className="text-cyan-500">🏊</span> Yüzme: <strong>{athlete.stats.thisMonth.swim} km</strong>
              </span>
              <span className="text-xs text-gray-600 flex items-center gap-1">
                <span className="text-orange-500">🚴</span> Bisiklet: <strong>{athlete.stats.thisMonth.bike} km</strong>
              </span>
              <span className="text-xs text-gray-600 flex items-center gap-1">
                <span className="text-purple-500">🏃</span> Koşu: <strong>{athlete.stats.thisMonth.run} km</strong>
              </span>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-bold text-primary-600">%{athlete.stats.attendanceRate}</p>
            <p className="text-xs text-gray-500">Katılım Oranı</p>
          </div>
        </div>

        {/* Attendance progress */}
        <div className="mt-4 pt-4 border-t border-purple-100">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Bu ay katılım</span>
            <span><strong className="text-gray-900">{athlete.stats.attendance}</strong>/20 antrenman</span>
          </div>
          <div className="w-full bg-purple-100 rounded-full h-2">
            <div
              className="h-2 bg-purple-500 rounded-full"
              style={{ width: `${athlete.stats.attendanceRate}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Performans Skoru"
          value={`${athlete.stats.performance}/100`}
          icon="⭐"
          accentColor="text-yellow-600 bg-yellow-50"
        />
        <StatCard
          label="Aidat Durumu"
          value="Bekliyor"
          icon="💳"
          accentColor="text-warning bg-warning-light"
        />
        <StatCard
          label="Sonraki Etkinlik"
          value="11 gün"
          icon="📅"
          accentColor="text-primary-600 bg-primary-50"
        />
        <StatCard
          label="Antrenman (Bu Ay)"
          value={`${athlete.stats.attendance} gün`}
          icon="🏋️"
          accentColor="text-success bg-success-light"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Messaging */}
        <Card className="flex flex-col" style={{ minHeight: 340 }}>
          <CardHeader>
            <CardTitle>Antrenörle Mesajlaşma</CardTitle>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Aktif</span>
          </CardHeader>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex',
                  msg.fromCoach ? 'justify-start' : 'justify-end'
                )}
              >
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm',
                    msg.fromCoach
                      ? 'bg-gray-100 text-gray-800 rounded-tl-sm'
                      : 'bg-primary-600 text-white rounded-tr-sm'
                  )}
                >
                  {msg.fromCoach && (
                    <p className="text-xs font-semibold mb-1 text-primary-700">{msg.from}</p>
                  )}
                  <p>{msg.text}</p>
                  <p className={cn('text-xs mt-1', msg.fromCoach ? 'text-gray-400' : 'text-primary-200')}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
            <div className="flex-1 bg-gray-50 rounded-xl px-3 py-2 text-sm text-gray-400 border border-gray-200">
              Mesaj yazın...
            </div>
            <button className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white hover:bg-primary-700 transition-colors flex-shrink-0">
              ↑
            </button>
          </div>
        </Card>

        <div className="space-y-4">
          {/* Next workout */}
          {upcomingWorkout && (
            <Card>
              <CardHeader>
                <CardTitle>Sonraki Antrenman</CardTitle>
              </CardHeader>
              <div className="flex items-center gap-4 p-3 bg-primary-50 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center text-white text-xl flex-shrink-0">
                  🏊
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{upcomingWorkout.name}</p>
                  <p className="text-sm text-gray-500">{upcomingWorkout.date} · {upcomingWorkout.duration} dakika</p>
                  {upcomingWorkout.notes && (
                    <p className="text-xs text-gray-400 mt-0.5">{upcomingWorkout.notes}</p>
                  )}
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                  Katılamayacağız
                </button>
                <button className="flex-1 py-2 text-sm font-medium bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                  Katılacağız ✓
                </button>
              </div>
            </Card>
          )}

          {/* Payment */}
          <Card>
            <CardHeader>
              <CardTitle>Aidat Durumu</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {parentPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Nisan 2026 Aidatı</p>
                    <p className="text-xs text-gray-500">Son ödeme: {formatShortDate(payment.dueDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{formatCurrency(payment.amount)}</p>
                    <PaymentStatusBadge status={payment.status} />
                  </div>
                </div>
              ))}
              <button className="w-full py-2.5 text-sm font-semibold bg-warning text-white rounded-xl hover:bg-amber-600 transition-colors">
                Online Öde →
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Upcoming events */}
      <Card>
        <CardHeader>
          <CardTitle>Yaklaşan Etkinlikler</CardTitle>
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mockEvents.map((event) => {
            const config = eventTypeConfig[event.type];
            return (
              <div key={event.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <span className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0', config.color)}>
                  {config.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{event.title}</p>
                  <p className="text-xs text-gray-500">{event.date} · {event.location}</p>
                </div>
                <div className="shrink-0">
                  {event.registered ? (
                    <span className="text-xs text-success font-medium">Kayıtlı ✓</span>
                  ) : (
                    <button className="text-xs text-primary-600 font-medium hover:text-primary-700">
                      Katıl
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Son Bildirimler</CardTitle>
          <span className="text-xs bg-danger text-white rounded-full px-2 py-0.5 font-medium">
            {mockNotifications.filter((n) => !n.read).length} yeni
          </span>
        </CardHeader>
        <div className="space-y-3">
          {mockNotifications.map((notif) => {
            const icons = { payment: '💳', workout: '🏋️', attendance: '✅', message: '💬', event: '📅' };
            return (
              <div
                key={notif.id}
                className={cn(
                  'flex gap-3 p-3 rounded-xl',
                  !notif.read ? 'bg-primary-50 border border-primary-100' : 'bg-gray-50'
                )}
              >
                <span className="text-xl flex-shrink-0" aria-hidden="true">{icons[notif.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className={cn('text-sm', !notif.read ? 'font-semibold text-gray-900' : 'text-gray-700')}>
                    {notif.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                </div>
                {!notif.read && (
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" aria-label="Okunmamış" />
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
