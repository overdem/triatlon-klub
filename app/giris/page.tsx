import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Giriş Yap' };

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 border-b border-gray-100 bg-white">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold text-sm">T</div>
          <span className="font-semibold text-gray-900 text-sm">Triatlon Kulüp</span>
        </Link>
        <Link href="/kayit" className="text-sm text-primary-600 font-medium hover:text-primary-700">
          Hesap Oluştur →
        </Link>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Giriş Yap</h1>
            <p className="text-gray-500 mt-2 text-sm">Hesabınıza erişmek için bilgilerinizi girin</p>
          </div>

          {/* Demo role buttons */}
          <div className="mb-6 p-4 bg-primary-50 rounded-xl border border-primary-100">
            <p className="text-xs font-semibold text-primary-700 mb-3">Hızlı Demo Erişimi:</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: 'Yönetici', href: '/demo/yonetici', color: 'bg-primary-600' },
                { role: 'Antrenör', href: '/demo/antrenor', color: 'bg-green-600' },
                { role: 'Sporcu', href: '/demo/sporcu', color: 'bg-purple-600' },
                { role: 'Veli', href: '/demo/veli', color: 'bg-orange-500' },
              ].map((item) => (
                <Link
                  key={item.role}
                  href={item.href}
                  className={`${item.color} text-white text-center py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity`}
                >
                  {item.role} Demo
                </Link>
              ))}
            </div>
          </div>

          <form className="space-y-4" aria-label="Giriş formu">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                E-posta
              </label>
              <input
                id="email"
                type="email"
                placeholder="ornek@kulup.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Şifre
                </label>
                <button type="button" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                  Şifremi Unuttum
                </button>
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="remember" className="text-sm text-gray-600">Beni Hatırla</label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors shadow-sm text-sm"
            >
              Giriş Yap
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Hesabınız yok mu?{' '}
            <Link href="/kayit" className="text-primary-600 font-medium hover:text-primary-700">
              Ücretsiz Deneyin
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
