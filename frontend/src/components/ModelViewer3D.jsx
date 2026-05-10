import { useTranslation } from 'react-i18next';
import { RotateCcw } from 'lucide-react';

export default function ModelViewer3D({ folder, modelFile }) {
  const { t } = useTranslation();

  const src = `/models/${encodeURIComponent(folder)}/${encodeURIComponent(modelFile)}`;

  return (
    <div className="relative w-full h-full min-h-80 bg-base-300 rounded-xl overflow-hidden">
      <model-viewer
        src={src}
        camera-controls
        auto-rotate
        auto-rotate-delay="3000"
        shadow-intensity="1"
        exposure="0.9"
        environment-image="neutral"
        style={{ width: '100%', height: '100%' }}
        loading="eager"
        reveal="auto"
      >
        <div slot="progress-bar" className="hidden" />
      </model-viewer>
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs opacity-40 whitespace-nowrap pointer-events-none">
        {t('rotate_hint')}
      </p>
    </div>
  );
}
