import { useTranslation } from 'react-i18next';
import { Search, X } from 'lucide-react';

export default function SearchBar({ query, yearFrom, yearTo, onChange }) {
  const { t } = useTranslation();

  function reset() {
    onChange({ query: '', yearFrom: '', yearTo: '' });
  }

  const hasFilter = query || yearFrom || yearTo;

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <label className="input flex-1 flex items-center gap-2">
        <Search size={16} className="opacity-50 shrink-0" />
        <input
          type="text"
          className="grow"
          placeholder={t('search_placeholder')}
          value={query}
          onChange={e => onChange({ query: e.target.value, yearFrom, yearTo })}
        />
      </label>

      <label className="input w-32 flex items-center gap-1">
        <span className="text-xs opacity-50 shrink-0">{t('year_from')}</span>
        <input
          type="number"
          className="grow w-0"
          placeholder="1500"
          value={yearFrom}
          onChange={e => onChange({ query, yearFrom: e.target.value, yearTo })}
        />
      </label>

      <label className="input w-32 flex items-center gap-1">
        <span className="text-xs opacity-50 shrink-0">{t('year_to')}</span>
        <input
          type="number"
          className="grow w-0"
          placeholder="1800"
          value={yearTo}
          onChange={e => onChange({ query, yearFrom, yearTo: e.target.value })}
        />
      </label>

      {hasFilter && (
        <button onClick={reset} className="btn btn-ghost btn-square" title={t('reset')}>
          <X size={18} />
        </button>
      )}
    </div>
  );
}
