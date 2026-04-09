import type { Metadata } from 'next';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { LevelBadge } from '@/components/ui/badge';
import { mockAthletes, mockCoachStats, mockWorkouts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: 'Antrenör Paneli' };

const disciplineConfig = {
  swim: { label: 'Yüzme', icon: '🏊', color: 'bg-cyan-500' },
  bike: { label: 'Bisiklet', icon: '🚴', color: 'bg-orange-500' },
  run: { label: 'Koşu', icon: '🏃', color: 'bg-purple-500' },
  strength: { label: 'Güç', icon: '🏋️', color: 'bg-gray-500' },
  brick: { label: 'Brick', icon: '🔥', color: 'bg-red-500' },
  rest: { label: 'Dinlenme', icon: '😴', color: 'bg-green-400' },
};

export default function CoachDashboard() {
  const myAthletes = mockAthletes.filter((a) => a.coach === 'Murat Yıldız');

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Antrenör Paneli</h1>
          <p className="text-sm text-gray-500 mt-0.5">Murat Yıldız · 9 Nisan 2026</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
          <span className="text-green-600 text-xs font-medium">Demo Modu</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          label="Sporcularım"
          value={mockCoachStats.myAthletes}
          icon="🏃"
          accentColor="text-green-600 bg-green-50"
        />
        <StatCard
          label="Bugün Katılan"
          value={`${mockCoachStats.todayAttendance}/${mockCoachStats.myAthletes}`}
          icon="✅"
          accentColor="text-success bg-success-light"
        />
        <StatCard
          label="Katılım Oranı"
          value={`%${mockCoachStats.attendanceRate}`}
          icon="📊"
          change={3}
          changeLabel="geçen haftaya göre"
          accentColor="text-primary-600 bg-primary-50"
        />
        <StatCard
          label="Bekleyen Rapor"
          value={mockCoachStats.pendingReports}
          icon="📝"
          accentColor="text-warning bg-warning-light"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Today's workouts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Bu Haftanın Antrenmanları</CardTitle>
            <button className="text-xs text-primary-600 font-medium">Yeni Ekle +</button>
          </CardHeader>
          <div className="space-y-3">
            {mockWorkouts.map((workout) => {
              const config = disciplineConfig[workout.discipline];
              return (
                <div
                  key={workout.id}
                  className={cn(
                    'flex items-start gap-3 p-3 rounded-lg border',
                    workout.completed ? 'bg-green-50/50 border-green-100' : 'bg-gray-50 border-gray-100'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center text-white text-base flex-shrink-0', config.color)}>
                    {config.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-gray-900">{workout.name}</p>
                      <span className={cn(
                        'text-xs px-2 py-0.5 rounded-full font-medium',
                        workout.completed ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      )}>
                        {workout.completed ? 'Tamamlandı' : 'Planlandı'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {workout.date} · {workout.duration} dk
                      {workout.distance ? ` · ${workout.distance} km` : ''}
                      {workout.rpe ? ` · RPE ${workout.rpe}/10` : ''}
                    </p>
                    {workout.notes && (
                      <p className="text-xs text-gray-400 mt-1 italic">{workout.notes}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Bugün Yoklama</CardTitle>
            <span className="text-xs text-gray-400">{mockCoachStats.todayAttendance}/{mockCoachStats.myAthletes}</span>
          </CardHeader>
          <div className="space-y-2">
            {myAthletes.map((athlete, i) => {
              const present = i < 3;
              return (
                <div key={athlete.id} className="flex items-center gap-3 py-1.5">
                  <Avatar initials={athlete.avatarInitials} color={athlete.color} size="sm" />
                  <span className="flex-1 text-sm text-gray-700">{athlete.name}</span>
                  <span className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs',
                    present ? 'bg-success-light text-success' : 'bg-gray-100 text-gray-400'
                  )}>
                    {present ? '✓' : '—'}
                  </span>
                </div>
              );
            })}
          </div>
          <button className="mt-4 w-full py-2.5 text-sm font-medium bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            Yoklama Al
          </button>
        </Card>
      </div>

      {/* My athletes */}
      <Card noPadding>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <CardTitle>Sporcularım</CardTitle>
          <button className="text-xs text-primary-600 font-medium hover:text-primary-700">Tümünü Gör →</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {myAthletes.map((athlete) => (
            <div key={athlete.id} className="p-4 hover:bg-gray-50/50">
              <div className="flex items-center gap-3 mb-3">
                <Avatar initials={athlete.avatarInitials} color={athlete.color} />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{athlete.name}</p>
                  <LevelBadge level={athlete.level} />
                </div>
              </div>
              {/* Discipline bars */}
              <div className="space-y-1.5">
                {[
                  { label: 'Yüzme', value: athlete.stats.thisMonth.swim, unit: 'km', color: 'bg-cyan-400' },
                  { label: 'Bisiklet', value: athlete.stats.thisMonth.bike, unit: 'km', color: 'bg-orange-400' },
                  { label: 'Koşu', value: athlete.stats.thisMonth.run, unit: 'km', color: 'bg-purple-400' },
                ].map((d) => (
                  <div key={d.label} className="flex items-center gap-2 text-xs">
                    <span className="w-12 text-gray-500 shrink-0">{d.label}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div
                        className={cn('h-1.5 rounded-full', d.color)}
                        style={{ width: `${Math.min(100, (d.value / 200) * 100)}%` }}
                      />
                    </div>
                    <span className="w-12 text-right text-gray-600 font-medium">{d.value} {d.unit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>Katılım: <strong className="text-gray-800">%{athlete.stats.attendanceRate}</strong></span>
                <span>Skor: <strong className="text-gray-800">{athlete.stats.performance}/100</strong></span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
