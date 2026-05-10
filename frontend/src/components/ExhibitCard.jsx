import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

function modelSrc(exhibit) {
  const folder = encodeURIComponent(exhibit.folder);
  const file = encodeURIComponent(exhibit.model_file);
  return `/models/${folder}/${file}`;
}

export default function ExhibitCard({ exhibit }) {
  const { t } = useTranslation();
  const lang = i18n.language;

  const name = lang === 'en' ? exhibit.name_en : exhibit.name_ru;
  const yearText = lang === 'en' ? exhibit.year_text_en : exhibit.year_text_ru;
  const material = lang === 'en' ? exhibit.material_en : exhibit.material_ru;

  return (
    <Link
      to={`/exhibit/${exhibit.slug}`}
      className="card bg-base-200 border border-base-300 hover:border-primary/50 hover:shadow-lg transition-all duration-200 group overflow-hidden"
    >
      <figure className="h-52 bg-base-300 relative overflow-hidden">
        <model-viewer
          src={modelSrc(exhibit)}
          camera-controls
          auto-rotate
          auto-rotate-delay="0"
          rotation-per-second="20deg"
          interaction-prompt="none"
          shadow-intensity="0.5"
          exposure="0.8"
          style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        />
        <div className="absolute inset-0 group-hover:bg-primary/5 transition-colors" />
      </figure>

      <div className="card-body p-4 gap-1">
        <h2 className="card-title font-serif text-base leading-snug line-clamp-2">
          {name}
        </h2>

        <div className="flex flex-wrap gap-2 mt-1">
          {yearText && (
            <span className="badge badge-outline badge-sm">{yearText}</span>
          )}
          {exhibit.caliber && (
            <span className="badge badge-ghost badge-sm">{exhibit.caliber}</span>
          )}
          {material && (
            <span className="badge badge-ghost badge-sm">{material}</span>
          )}
        </div>

        {exhibit.origin_ru && (
          <p className="text-xs opacity-50 mt-1">
            {lang === 'en' ? exhibit.origin_en : exhibit.origin_ru}
          </p>
        )}
      </div>
    </Link>
  );
}
