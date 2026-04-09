import type { Metadata } from 'next';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAthletes, mockWorkouts, mockPerformanceHistory, mockEvents, mockNotifications } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: 'Sporcu Paneli' };

const athlete = mockAthletes[0];

const disciplineConfig = {
  swim: { label: 'Yüzme', icon: '🏊', color: 'bg-cyan-500', textColor: 'text-cyan-600', bgLight: 'bg-cyan-50' },
  bike: { label: 'Bisiklet', icon: '🚴', color: 'bg-orange-500', textColor: 'text-orange-600', bgLight: 'bg-orange-50' },
  run: { label: 'Koşu', icon: '🏃', color: 'bg-purple-500', textColor: 'text-purple-600', bgLight: 'bg-purple-50' },
  strength: { label: 'Güç', icon: '🏋️', color: 'bg-gray-500', textColor: 'text-gray-600', bgLight: 'bg-gray-50' },
  brick: { label: 'Brick', icon: '🔥', color: 'bg-red-500', textColor: 'text-red-600', bgLight: 'bg-red-50' },
  rest: { label: 'Dinlenme', icon: '😴', color: 'bg-green-400', textColor: 'text-green-600', bgLight: 'bg-green-50' },
};

const eventTypeConfig = {
  race: { label: 'Yarış', icon: '🏆', color: 'text-yellow-700 bg-yellow-50' },
  camp: { label: 'Kamp', icon: '⛺', color: 'text-blue-700 bg-blue-50' },
  meeting: { label: 'Toplantı', icon: '📋', color: 'text-gray-700 bg-gray-50' },
  social: { label: 'Sosyal', icon: '🎉', color: 'text-pink-700 bg-pink-50' },
};

export default function AthleteDashboard() {
  const upcomingWorkouts = mockWorkouts.filter((w) => !w.completed);
  const completedWorkouts = mockWorkouts.filter((w) => w.completed);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
          {athlete.avatarInitials}
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Merhaba, Burak!</h1>
          <p className="text-sm text-gray-500">9 Nisan 2026 · İleri Seviye Sporcu</p>
        </div>
        <div className="ml-auto flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-lg px-3 py-1.5">
          <span className="text-purple-600 text-xs font-medium">Demo Modu</span>
        </div>
      </div>

      {/* Monthly stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          label="Bu Ay Yüzme"
          value={`${athlete.stats.thisMonth.swim} km`}
          icon="🏊"
          accentColor="text-cyan-600 bg-cyan-50"
        />
        <StatCard
          label="Bu Ay Bisiklet"
          value={`${athlete.stats.thisMonth.bike} km`}
          icon="🚴"
          accentColor="text-orange-600 bg-orange-50"
        />
        <StatCard
          label="Bu Ay Koşu"
          value={`${athlete.stats.thisMonth.run} km`}
          icon="🏃"
          accentColor="text-purple-600 bg-purple-50"
        />
        <StatCard
          label="Katılım Oranı"
          value={`%${athlete.stats.attendanceRate}`}
          icon="✅"
          change={5}
          changeLabel="geçen ay"
          accentColor="text-success bg-success-light"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Upcoming workouts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Yaklaşan Antrenmanlar</CardTitle>
            <span className="text-xs text-gray-400">Bu hafta</span>
          </CardHeader>
          <div className="space-y-2">
            {upcomingWorkouts.map((workout) => {
              const config = disciplineConfig[workout.discipline];
              return (
                <div key={workout.id} className={cn('flex items-center gap-3 p-3 rounded-xl', config.bgLight)}>
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg flex-shrink-0', config.color)}>
                    {config.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{workout.name}</p>
                    <p className="text-xs text-gray-500">
                      {workout.date} · {workout.duration} dk
                      {workout.distance ? ` · ${workout.distance} km` : ''}
                    </p>
                    {workout.notes && (
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{workout.notes}</p>
                    )}
                  </div>
                  {workout.rpe && (
                    <div className="flex flex-col items-center shrink-0">
                      <span className="text-xs text-gray-400">RPE</span>
                      <span className={cn('text-lg font-bold', config.textColor)}>{workout.rpe}</span>
                    </div>
                  )}
                </div>
              );
            })}
            {completedWorkouts.length > 0 && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 opacity-60">
                <div className="w-10 h-10 rounded-xl bg-green-400 flex items-center justify-center text-white text-lg flex-shrink-0">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700">{completedWorkouts[0].name}</p>
                  <p className="text-xs text-gray-500">Tamamlandı · {completedWorkouts[0].date}</p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Events & notifications */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Etkinlikler</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {mockEvents.slice(0, 3).map((event) => {
                const config = eventTypeConfig[event.type];
                return (
                  <div key={event.id} className="flex items-start gap-3">
                    <span className={cn('flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm', config.color)}>
                      {config.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} · {event.location}</p>
                    </div>
                    {event.registered && (
                      <span className="text-xs text-success font-medium shrink-0">Kayıtlı</span>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Bildirimler</CardTitle>
              <span className="text-xs bg-danger text-white rounded-full px-2 py-0.5 font-medium">
                {mockNotifications.filter((n) => !n.read).length}
              </span>
            </CardHeader>
            <div className="space-y-3">
              {mockNotifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className={cn('text-sm', !notif.read && 'font-medium')}>
                  <p className="text-gray-900">{notif.title}</p>
                  <p className="text-xs text-gray-500 font-normal">{notif.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Performance chart */}
      <Card>
        <CardHeader>
          <CardTitle>Performans Gelişimi (Son 7 Ay)</CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <div className="min-w-[480px]">
            {/* Simple bar chart simulation */}
            <div className="flex items-end gap-2 h-40">
              {mockPerformanceHistory.map((month) => {
                const maxBike = 620;
                const bikeH = Math.round((month.bike / maxBike) * 100);
                const runH = Math.round((month.run / 210) * 100);
                const swimH = Math.round((month.swim / 52) * 100);
                return (
                  <div key={month.month} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex items-end gap-0.5 h-32">
                      <div
                        className="flex-1 bg-cyan-400 rounded-t-sm"
                        style={{ height: `${swimH}%` }}
                        title={`Yüzme: ${month.swim} km`}
                      />
                      <div
                        className="flex-1 bg-orange-400 rounded-t-sm"
                        style={{ height: `${bikeH}%` }}
                        title={`Bisiklet: ${month.bike} km`}
                      />
                      <div
                        className="flex-1 bg-purple-400 rounded-t-sm"
                        style={{ height: `${runH}%` }}
                        title={`Koşu: ${month.run} km`}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{month.month}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-4 justify-center text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-cyan-400" /> Yüzme (km)</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-orange-400" /> Bisiklet (km)</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-purple-400" /> Koşu (km)</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
