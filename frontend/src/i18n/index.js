import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const ru = {
  translation: {
    title: 'Музей артиллерии',
    subtitle: 'Коллекция исторических орудий',
    catalog: 'Каталог',
    search_placeholder: 'Поиск по названию или описанию…',
    year_from: 'Год от',
    year_to: 'Год до',
    reset: 'Сбросить',
    loading: 'Загрузка…',
    not_found: 'Экспонат не найден',
    back: 'Назад в каталог',
    no_results: 'Экспонаты не найдены',
    caliber: 'Калибр',
    length: 'Длина',
    weight: 'Масса',
    material: 'Материал',
    master: 'Мастер',
    origin: 'Место изготовления',
    year: 'Год',
    rotate_hint: 'Перетащите для вращения, прокрутите для масштаба',
    exhibits_count: 'экспонатов в коллекции',
    centuries: 'Века истории артиллерии',
    interactive_3d: 'Интерактивные 3D-модели',
    hero_desc: 'Исследуйте уникальные артиллерийские орудия XVI–XVIII веков. Вращайте модели, изучайте детали и погружайтесь в историю.',
    explore_catalog: 'Перейти к каталогу',
    description: 'Описание',
    specifications: 'Характеристики',
    cm: 'см',
    kg: 'кг',
  }
};

const en = {
  translation: {
    title: 'Artillery Museum',
    subtitle: 'Collection of Historical Weapons',
    catalog: 'Catalog',
    search_placeholder: 'Search by name or description…',
    year_from: 'Year from',
    year_to: 'Year to',
    reset: 'Reset',
    loading: 'Loading…',
    not_found: 'Exhibit not found',
    back: 'Back to catalog',
    no_results: 'No exhibits found',
    caliber: 'Caliber',
    length: 'Length',
    weight: 'Weight',
    material: 'Material',
    master: 'Master',
    origin: 'Place of manufacture',
    year: 'Year',
    rotate_hint: 'Drag to rotate, scroll to zoom',
    exhibits_count: 'exhibits in collection',
    centuries: 'Centuries of artillery history',
    interactive_3d: 'Interactive 3D models',
    hero_desc: 'Explore unique artillery pieces from the 16th–18th centuries. Rotate models, study details, and immerse yourself in history.',
    explore_catalog: 'Explore the catalog',
    description: 'Description',
    specifications: 'Specifications',
    cm: 'cm',
    kg: 'kg',
  }
};

const savedLang = localStorage.getItem('lang') || 'ru';

i18n.use(initReactI18next).init({
  resources: { ru, en },
  lng: savedLang,
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});

export default i18n;
