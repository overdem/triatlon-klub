const features = [
  {
    icon: '💳',
    title: 'Akıllı Aidat Takibi',
    description:
      'Otomatik hatırlatmalar, online ödeme ve gecikmiş aidat yönetimi. Tüm finansal süreçleri tek ekrandan kontrol edin.',
    points: ['Otomatik SMS/e-posta hatırlatma', 'İyzico ile online ödeme', 'Gecikmiş aidat takibi', 'Aylık gelir raporları'],
    color: 'bg-blue-50 text-blue-600',
    accentColor: 'border-blue-200',
  },
  {
    icon: '🏋️',
    title: 'Antrenman Planlama',
    description:
      'Sporcunuza özel programlar hazırlayın. Yüzme, bisiklet ve koşu için ayrı ayrı takip, performans grafikleri.',
    points: ['Kişisel antrenman programları', 'Performans grafikleri', 'Strava/Garmin entegrasyonu', 'Yorgunluk analizi'],
    color: 'bg-purple-50 text-purple-600',
    accentColor: 'border-purple-200',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Veli İletişim Sistemi',
    description:
      'Veliler çocuklarının her antrenmandan haberdar olsun. Anlık yoklama bildirimleri, mesajlaşma ve gelişim raporları.',
    points: ['Anlık yoklama bildirimleri', 'Antrenörle mesajlaşma', 'Aylık gelişim raporları', 'Fotoğraf galerisi'],
    color: 'bg-green-50 text-green-600',
    accentColor: 'border-green-200',
  },
  {
    icon: '📊',
    title: 'Güçlü Raporlama',
    description:
      'Kulüp yöneticileri için finansal raporlar, antrenörler için sporcu gelişim analizleri. Veriye dayalı kararlar alın.',
    points: ['Aylık gelir/gider özeti', 'Sporcu performans grafikleri', 'Katılım istatistikleri', 'PDF rapor export'],
    color: 'bg-orange-50 text-orange-600',
    accentColor: 'border-orange-200',
  },
  {
    icon: '📅',
    title: 'Etkinlik Yönetimi',
    description:
      'Yarışlar, kamplar ve toplantılar için takvim yönetimi. Katılım takibi ve otomatik hatırlatmalar.',
    points: ['Yarış takvimi', 'Kamp organizasyonu', 'Katılım takibi', 'Otomatik hatırlatmalar'],
    color: 'bg-teal-50 text-teal-600',
    accentColor: 'border-teal-200',
  },
  {
    icon: '🔒',
    title: 'Güvenli & Uyumlu',
    description:
      'KVKK uyumlu, şifreli veri saklama. Her kullanıcı sadece yetkili olduğu bilgilere erişir.',
    points: ['KVKK uygunluğu', 'Rol bazlı yetkilendirme', 'Günlük otomatik yedekleme', 'SSL şifreleme'],
    color: 'bg-gray-50 text-gray-600',
    accentColor: 'border-gray-200',
  },
];

export function Features() {
  return (
    <section id="ozellikler" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-primary-600 text-sm font-semibold uppercase tracking-wider">Özellikler</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
            Kulübünüzün İhtiyacı Olan Her Şey
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Aidat yönetiminden performans analizine kadar tüm süreçler tek platformda.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`rounded-2xl border-2 ${feature.accentColor} p-6 transition-shadow hover:shadow-md`}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center text-2xl mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              <ul className="mt-4 space-y-2">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-success text-xs" aria-hidden="true">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Role cards */}
        <div className="mt-16" id="nasil-calisir">
          <div className="text-center mb-10">
            <p className="text-primary-600 text-sm font-semibold uppercase tracking-wider">Nasıl Çalışır?</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">Her Kullanıcı İçin Özel Deneyim</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { role: 'Yönetici', icon: '👔', desc: 'Mali raporlar, sporcu yönetimi, genel kontrol', color: 'bg-primary-600', href: '/demo/yonetici' },
              { role: 'Antrenör', icon: '🎯', desc: 'Antrenman planları, yoklama, veli raporları', color: 'bg-green-600', href: '/demo/antrenor' },
              { role: 'Sporcu', icon: '🏃', desc: 'Kişisel program, performans takibi, takvim', color: 'bg-purple-600', href: '/demo/sporcu' },
              { role: 'Veli', icon: '👨‍👩‍👧', desc: 'Çocuğun gelişimi, aidat, mesajlaşma', color: 'bg-orange-500', href: '/demo/veli' },
            ].map((item) => (
              <a
                key={item.role}
                href={item.href}
                className="group rounded-2xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-md transition-all text-center"
              >
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3 group-hover:scale-105 transition-transform`}>
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">{item.role}</h3>
                <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                <span className="mt-3 inline-block text-xs text-primary-600 font-medium group-hover:underline">
                  Demo gör →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
