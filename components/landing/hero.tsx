import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white" />
        <div className="absolute -bottom-32 -left-16 w-80 h-80 rounded-full bg-white" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span>🏆</span>
            <span>Türkiye&apos;nin İlk Triatlon Yönetim Platformu</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white text-balance leading-tight">
            Kulübünüzü{' '}
            <span className="text-yellow-300">Dijital&apos;e Taşıyın</span>
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto text-balance">
            Aidat takibinden performans analizine, veli iletişiminden antrenman planlamasına —
            kulübünüzün tüm işlerini tek platformda yönetin.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/kayit"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-gray-50 transition-colors shadow-lg text-base"
            >
              Ücretsiz Demo Başlat
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/demo/yonetici"
              className="inline-flex items-center justify-center gap-2 bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/25 transition-colors border border-white/30 text-base"
            >
              <span aria-hidden="true">▶</span>
              Canlı Demo İzle
            </Link>
          </div>

          {/* Trust signals */}
          <p className="mt-6 text-white/60 text-sm">
            Kredi kartı gerektirmez · 14 gün ücretsiz · İstediğiniz zaman iptal
          </p>
        </div>

        {/* Stats strip */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { value: '50+', label: 'Aktif Sporcu' },
            { value: '4', label: 'Kullanıcı Rolü' },
            { value: '%94', label: 'Aidat Tahsilat' },
            { value: '3', label: 'Branş Takibi' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 rounded-xl p-4 text-center border border-white/20">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-white/70 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
