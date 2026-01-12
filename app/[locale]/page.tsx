import {useTranslations, useLocale} from 'next-intl';

// Simple Navigation component inline to avoid import issues
function Navigation() {
  const locale = useLocale();
  
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-slate-900">
              MJ PG Commodities
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-600">Language:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <a
                href="/en"
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  locale === 'en' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </a>
              <a
                href="/nl"
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  locale === 'nl' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                NL
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative text-white py-24 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-section.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-900/75"></div>
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-300 max-w-4xl mx-auto">
              {t('hero.subtitle')}
            </p>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">
            {t('origin.title')}
          </h2>
          <p className="text-lg text-slate-700 leading-relaxed text-center max-w-3xl mx-auto">
            {t('origin.content')}
          </p>
        </div>
      </section>

      {/* The Founders Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center">
            {t('founders.title')}
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {/* MJ Card */}
            <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {t('founders.mj.name')}
                </h3>
                <p className="text-blue-600 font-semibold mb-4">
                  {t('founders.mj.title')}
                </p>
                <p className="text-slate-700 leading-relaxed">
                  {t('founders.mj.description')}
                </p>
              </div>
            </div>

            {/* PG Card */}
            <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  {t('founders.pg.name')}
                </h3>
                <p className="text-blue-600 font-semibold mb-4">
                  {t('founders.pg.title')}
                </p>
                <p className="text-slate-700 leading-relaxed">
                  {t('founders.pg.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">
            {t('contact.title')}
          </h2>
          <div className="space-y-4">
            <p className="text-xl">
              <a 
                href={`mailto:${t('contact.email')}`}
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                {t('contact.email')}
              </a>
            </p>
            <p className="text-slate-400">
              {t('contact.location')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
