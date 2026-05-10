import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { ArrowLeft, Ruler, Weight, Layers, MapPin, User } from 'lucide-react';
import ModelViewer3D from '../components/ModelViewer3D';
import Description from '../components/Description';

function Spec({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2 text-sm">
      <Icon size={15} className="text-primary mt-0.5 shrink-0" />
      <div>
        <span className="opacity-50 text-xs uppercase tracking-wide">{label}</span>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
}

export default function ExhibitPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const lang = i18n.language;
  const [exhibit, setExhibit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/exhibits/${slug}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { setExhibit(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!exhibit) {
    return (
      <div className="max-w-xl mx-auto py-32 text-center px-4">
        <p className="text-xl mb-4">{t('not_found')}</p>
        <Link to="/" className="btn btn-primary">{t('back')}</Link>
      </div>
    );
  }

  const name = lang === 'en' ? exhibit.name_en : exhibit.name_ru;
  const yearText = lang === 'en' ? exhibit.year_text_en : exhibit.year_text_ru;
  const material = lang === 'en' ? exhibit.material_en : exhibit.material_ru;
  const origin = lang === 'en' ? exhibit.origin_en : exhibit.origin_ru;
  const description = lang === 'en' ? exhibit.description_en : exhibit.description_ru;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/" className="btn btn-ghost btn-sm mb-6 gap-2">
        <ArrowLeft size={16} />
        {t('back')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 3D Model */}
        <div className="h-[28rem] lg:h-[36rem] lg:sticky lg:top-20 self-start">
          <ModelViewer3D folder={exhibit.folder} modelFile={exhibit.model_file} />
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-6">
          <div>
            {yearText && (
              <div className="badge badge-outline mb-2">{yearText}</div>
            )}
            <h1 className="font-serif text-2xl md:text-3xl font-bold leading-tight">
              {name}
            </h1>
          </div>

          {/* Quick specs */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-base-200 rounded-xl border border-base-300">
            <Spec icon={Ruler} label={t('caliber')} value={exhibit.caliber} />
            <Spec
              icon={Ruler}
              label={t('length')}
              value={exhibit.length_cm ? `${exhibit.length_cm} ${t('cm')}` : null}
            />
            <Spec
              icon={Weight}
              label={t('weight')}
              value={exhibit.weight_kg ? `${exhibit.weight_kg} ${t('kg')}` : null}
            />
            <Spec icon={Layers} label={t('material')} value={material} />
            <Spec icon={User} label={t('master')} value={exhibit.master} />
            <Spec icon={MapPin} label={t('origin')} value={origin} />
          </div>

          {/* Description */}
          <div className="divider my-0" />
          <Description markdown={description} />
        </div>
      </div>
    </div>
  );
}
