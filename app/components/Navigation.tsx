'use client';

import {useTranslations, useLocale} from 'next-intl';
import {useRouter, usePathname} from 'next/navigation';

export default function Navigation() {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-slate-900">
              MJ PG Commodities
            </h1>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-600">{t('language')}:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => switchLanguage('en')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  locale === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage('nl')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  locale === 'nl'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                NL
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
