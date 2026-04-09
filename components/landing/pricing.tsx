import Link from 'next/link';

const plans = [
  {
    name: 'Deneme',
    price: 'Ücretsiz',
    period: '14 gün',
    description: 'Sistemi risk almadan deneyin.',
    features: [
      'Tüm özellikler aktif',
      '10 sporcu limiti',
      'E-posta desteği',
      'Kredi kartı gerektirmez',
    ],
    cta: 'Ücretsiz Başla',
    href: '/kayit',
    highlighted: false,
  },
  {
    name: 'Orta Ölçek',
    price: '₺3.500',
    period: 'ay',
    description: '50-150 sporcu kapasiteli kulüpler için.',
    features: [
      'Sınırsız kullanıcı',
      'WhatsApp bildirimleri',
      'Aylık 500 SMS',
      'Telefon desteği',
      'Gelişmiş raporlar',
      'iyzico ödeme entegrasyonu',
    ],
    cta: 'Demo Talep Et',
    href: '/kayit',
    highlighted: true,
    badge: 'Popüler',
  },
  {
    name: 'Kurumsal',
    price: 'Özel Fiyat',
    period: '',
    description: 'Büyük kulüpler ve federasyonlar için.',
    features: [
      'Sınırsız sporcu',
      'Özel mobil uygulama',
      'Akıllı asistan',
      'Akıllı saat entegrasyonu',
      'Öncelikli destek',
      'SLA garantisi',
    ],
    cta: 'İletişime Geç',
    href: '#iletisim',
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="fiyatlandirma" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-primary-600 text-sm font-semibold uppercase tracking-wider">Fiyatlandırma</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
            Şeffaf ve Adil Fiyatlar
          </h2>
          <p className="mt-4 text-gray-500">
            Gizli ücret yok. İstediğiniz zaman iptal edin.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 relative flex flex-col ${
                plan.highlighted
                  ? 'bg-primary-600 text-white shadow-xl shadow-primary-200 ring-2 ring-primary-600'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <div>
                <h3 className={`font-semibold text-lg ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.highlighted ? 'text-primary-200' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className={`text-3xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-sm ${plan.highlighted ? 'text-primary-200' : 'text-gray-500'}`}>
                      /{plan.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm">
                    <span className={plan.highlighted ? 'text-primary-200' : 'text-success'} aria-hidden="true">
                      ✓
                    </span>
                    <span className={plan.highlighted ? 'text-primary-100' : 'text-gray-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`mt-8 block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlighted
                    ? 'bg-white text-primary-700 hover:bg-gray-50'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Setup fee note */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Tek seferlik kurulum ücreti: <strong>₺15.000</strong> — Veri aktarımı, kurulum, 4 saat eğitim ve 3 ay yoğun destek dahil.
        </p>
      </div>
    </section>
  );
}
