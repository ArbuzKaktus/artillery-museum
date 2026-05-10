import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

export default function Header() {
  const { t } = useTranslation();

  function toggleLang() {
    const next = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  }

  return (
    <header className="navbar bg-base-200 border-b border-base-300 px-4 md:px-8 sticky top-0 z-50 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl select-none">⚔</span>
          <div>
            <div className="font-serif font-semibold text-lg leading-tight text-primary">
              {t('title')}
            </div>
            <div className="text-xs opacity-60 leading-tight hidden sm:block">
              {t('subtitle')}
            </div>
          </div>
        </Link>
      </div>
      <div className="flex-none gap-2">
        <button
          onClick={toggleLang}
          className="btn btn-ghost btn-sm font-semibold tracking-wide"
          title="Switch language"
        >
          {i18n.language === 'ru' ? 'EN' : 'RU'}
        </button>
      </div>
    </header>
  );
}
