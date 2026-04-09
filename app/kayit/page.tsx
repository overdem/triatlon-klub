import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Kayıt Ol' };

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 border-b border-gray-100 bg-white">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">T</div>
          <span className="font-semibold text-gray-900 text-sm">Triatlon Kulüp</span>
        </Link>
        <Link href="/giris" className="text-sm text-gray-600 hover:text-gray-900">
          Zaten hesabım var →
        </Link>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3 border border-green-100">
              <span>✓</span> 14 Gün Ücretsiz · Kredi Kartı Gerekmez
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Kulübünüzü Kaydedin</h1>
            <p className="text-gray-500 mt-2 text-sm">Demo hesabınızı dakikalar içinde oluşturun</p>
          </div>

          <form className="space-y-4" aria-label="Kayıt formu">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ad
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Ahmet"
                  autoComplete="given-name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Soyad
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Yılmaz"
                  autoComplete="family-name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="clubName" className="block text-sm font-medium text-gray-700 mb-1.5">
                Kulüp Adı
              </label>
              <input
                id="clubName"
                type="text"
                placeholder="İstanbul Triatlon Kulübü"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                E-posta
              </label>
              <input
                id="email"
                type="email"
                placeholder="ahmet@kulup.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                Telefon
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="0532 000 00 00"
                autoComplete="tel"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Şifre
              </label>
              <input
                id="password"
                type="password"
                placeholder="En az 8 karakter"
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="athleteCount" className="block text-sm font-medium text-gray-700 mb-1.5">
                Tahmini Sporcu Sayısı
              </label>
              <select
                id="athleteCount"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white"
              >
                <option value="">Seçin</option>
                <option value="1-20">1-20 sporcu</option>
                <option value="21-50">21-50 sporcu</option>
                <option value="51-100">51-100 sporcu</option>
                <option value="100+">100+ sporcu</option>
              </select>
            </div>

            <div className="flex items-start gap-2.5">
              <input
                id="terms"
                type="checkbox"
                className="w-4 h-4 mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 flex-shrink-0"
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                <span className="text-primary-600 font-medium hover:underline cursor-pointer">Kullanım Koşulları</span>
                {' '}ve{' '}
                <span className="text-primary-600 font-medium hover:underline cursor-pointer">KVKK Aydınlatma Metni</span>
                &apos;ni okudum ve kabul ediyorum.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-sm text-sm"
            >
              14 Günlük Denemeyi Başlat →
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-gray-400">
            Kayıt olduktan sonra demo hesabınıza yönlendirileceksiniz.
            Detay Multimedya ekibi 24 saat içinde sizinle iletişime geçecek.
          </p>

          <p className="mt-4 text-center text-sm text-gray-500">
            Hesabınız var mı?{' '}
            <Link href="/giris" className="text-primary-600 font-medium hover:text-primary-700">
              Giriş Yapın
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
