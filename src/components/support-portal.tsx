
'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { branding } from '@/lib/branding';
import { translations, type Locale } from '@/lib/translations';
import { ComplaintForm } from '@/components/complaint-form';

export function SupportPortal({
  page,
}: {
  page: 'home' | 'submit' | 'track';
}) {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('resolveiq-locale');

    if (saved === 'ar' || saved === 'en') {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir =
      locale === 'ar' ? 'rtl' : 'ltr';

    return () => {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    };
  }, [locale]);

  const t = translations[locale];

  function toggleLocale() {
    const next = locale === 'en' ? 'ar' : 'en';
    setLocale(next);
    localStorage.setItem('resolveiq-locale', next);
  }

  return (
    <div
      className="support-shell"
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <header className="support-header">
        <div className="support-header-inner">
          <Link href="/customer" className="alto-brand">
            <span className="alto-mark" aria-hidden="true">
              A
            </span>

            <span>
              {t.brand}
              <small>{t.support}</small>
            </span>
          </Link>

          <button
            className="language-button"
            onClick={toggleLocale}
            lang={locale === 'en' ? 'ar' : 'en'}
          >
            {t.language}
          </button>
        </div>
      </header>

      <main className="support-main">
        {page === 'home' ? (
          <>
            <Link className="back-link" href="/">
              <ArrowLeft
                size={15}
                className="direction-icon"
                aria-hidden="true"
              />
              {t.returnToPortal}
            </Link>

            <h1>{t.title}</h1>

            <p className="support-intro">
              {t.description}
            </p>

            <div className="support-options">
              <Link href="/support/submit">
                <span>
                  <strong>{t.submitTitle}</strong>
                  <small>{t.submitDescription}</small>

                  <span className="text-link">
                    {t.navSubmit}
                    <ArrowRight
                      size={15}
                      className="direction-icon"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>

              <Link href="/support/track">
                <span>
                  <strong>{t.trackTitle}</strong>
                  <small>{t.trackDescription}</small>

                  <span className="text-link">
                    {t.navTrack}
                    <ArrowRight
                      size={15}
                      className="direction-icon"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </Link>
            </div>
          </>
        ) : (
          <>
            <Link className="back-link" href="/customer">
              <ArrowLeft
                size={15}
                className="direction-icon"
                aria-hidden="true"
              />
              {t.back}
            </Link>

            <h1>
              {page === 'submit'
                ? t.submitTitle
                : t.trackTitle}
            </h1>

            {page === 'submit' ? <ComplaintForm locale={locale} /> : (
              <div className="notice"><strong>{t.unavailable}</strong><p>{t.trackPending}</p></div>
            )}
          </>
        )}
      </main>

      <footer className="support-footer">
        <div>
          {t.footer}{' '}
          <span dir="ltr">{branding.product}</span>
        </div>
      </footer>
    </div>
  );
}
