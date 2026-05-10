import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Crosshair, Clock, Boxes } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import ExhibitCard from '../components/ExhibitCard';

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

export default function CatalogPage() {
  const { t } = useTranslation();
  const [filters, setFilters] = useState({ query: '', yearFrom: '', yearTo: '' });
  const [exhibits, setExhibits] = useState([]);
  const [loading, setLoading] = useState(true);

  const debounced = useDebounce(filters, 300);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (debounced.query) params.set('q', debounced.query);
    if (debounced.yearFrom) params.set('year_from', debounced.yearFrom);
    if (debounced.yearTo) params.set('year_to', debounced.yearTo);

    fetch(`/api/exhibits?${params}`)
      .then(r => r.json())
      .then(data => { setExhibits(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [debounced]);

  const isFiltered = filters.query || filters.yearFrom || filters.yearTo;

  return (
    <>
      {/* Hero */}
      {!isFiltered && (
        <section className="relative bg-gradient-to-b from-base-300 to-base-100 py-16 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center text-[20rem] leading-none">
            ⚔
          </div>
          <div className="relative max-w-2xl mx-auto">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-primary">
              {t('title')}
            </h1>
            <p className="text-base-content/70 text-lg mb-8">{t('hero_desc')}</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Boxes size={18} className="text-primary" />
                <span><strong>10</strong> {t('exhibits_count')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-primary" />
                <span><strong>5</strong> {t('centuries')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Crosshair size={18} className="text-primary" />
                <span>{t('interactive_3d')}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search + Grid */}
      <section className="max-w-7xl mx-auto w-full px-4 py-8">
        <div className="mb-6">
          <SearchBar
            query={filters.query}
            yearFrom={filters.yearFrom}
            yearTo={filters.yearTo}
            onChange={setFilters}
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : exhibits.length === 0 ? (
          <div className="text-center py-20 opacity-50">{t('no_results')}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {exhibits.map(e => (
              <ExhibitCard key={e.slug} exhibit={e} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
