import { LandingNav } from '@/components/landing/nav';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Pricing } from '@/components/landing/pricing';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingNav />
      <main className="flex-1">
        <Hero />
        <Features />
        <Pricing />

        {/* Contact section */}
        <section id="iletisim" className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-primary-600 text-sm font-semibold uppercase tracking-wider">İletişim</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">Hemen Başlayalım</h2>
            <p className="mt-4 text-gray-500">
              Demo hesabı oluşturun veya bize ulaşın. Kulübünüze özel çözümü birlikte tasarlayalım.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center items-center">
              <div className="text-sm text-gray-600 space-y-2 text-left">
                <p className="flex items-center gap-2">
                  <span aria-hidden="true">📧</span>
                  <a href="mailto:info@detaymultimedia.com" className="text-primary-600 hover:underline">
                    info@detaymultimedia.com
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span aria-hidden="true">🌐</span>
                  <span>Detay Multimedya</span>
                </p>
              </div>
              <Link
                href="/kayit"
                className="inline-flex items-center gap-2 bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-primary-700 transition-colors shadow-md text-base"
              >
                Ücretsiz Demo Başlat
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">
                T
              </div>
              <span className="text-white font-semibold text-sm">Triatlon Kulüp Yönetim Sistemi</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
              <Link href="/demo/yonetici" className="hover:text-white transition-colors">Yönetici Demo</Link>
              <Link href="/demo/antrenor" className="hover:text-white transition-colors">Antrenör Demo</Link>
              <Link href="/demo/sporcu" className="hover:text-white transition-colors">Sporcu Demo</Link>
              <Link href="/demo/veli" className="hover:text-white transition-colors">Veli Demo</Link>
            </div>
            <p className="text-xs">© 2026 Detay Multimedya. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
