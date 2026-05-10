const express = require('express');
const path = require('path');
const router = express.Router();

const DATA_PATH = path.join(__dirname, '..', 'data.json');
let exhibits = require(DATA_PATH);

router.get('/', (req, res) => {
  const { q, year_from, year_to } = req.query;
  let result = exhibits;

  if (q) {
    const lower = q.toLowerCase();
    result = result.filter(e =>
      (e.name_ru && e.name_ru.toLowerCase().includes(lower)) ||
      (e.name_en && e.name_en.toLowerCase().includes(lower)) ||
      (e.description_ru && e.description_ru.toLowerCase().includes(lower)) ||
      (e.description_en && e.description_en.toLowerCase().includes(lower))
    );
  }
  if (year_from) {
    const yf = Number(year_from);
    result = result.filter(e =>
      (e.year_to !== null ? e.year_to : e.year_from) >= yf
    );
  }
  if (year_to) {
    const yt = Number(year_to);
    result = result.filter(e => e.year_from <= yt);
  }

  const list = result.map(({ description_ru, description_en, ...rest }) => rest);
  res.json(list);
});

router.get('/:slug', (req, res) => {
  const exhibit = exhibits.find(e => e.slug === req.params.slug);
  if (!exhibit) return res.status(404).json({ error: 'Not found' });
  res.json(exhibit);
});

module.exports = router;
