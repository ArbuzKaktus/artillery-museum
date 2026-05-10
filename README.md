# Музей артиллерии / Artillery Museum

Веб-каталог коллекции исторических артиллерийских орудий XVI–XVIII веков.
A web catalog of a historical artillery collection from the 16th–18th centuries.

## Стек / Stack

- **Backend**: Node.js + Express, данные из `backend/src/data.json`
- **Frontend**: React + Vite + Tailwind CSS + DaisyUI (тема `luxury`)
- **3D**: Google `<model-viewer>` — вращение, масштаб, PBR-текстуры
- **i18n**: react-i18next (RU / EN)
- **Деплой**: Docker Compose + Nginx

## Локальная разработка

```bash
# Backend
cd backend && npm install && node src/index.js

# Frontend (в отдельном терминале)
cd frontend && npm install && npm run dev
```

Откройте http://localhost:5173

## Деплой на сервере

> Требования: Ubuntu/Debian, Docker 20+, открытый порт 80 (и 443 для HTTPS).

### Шаг 1 — Установить Docker на сервере

```bash
apt update && apt install -y docker.io docker-compose-plugin
systemctl enable --now docker
```

### Шаг 2 — Скопировать проект на сервер

С вашей машины:

```bash
# Копируем весь проект (включая папку Пушки с 3D-моделями)
scp -r /path/to/museum user@YOUR_SERVER_IP:/opt/museum
```

Или через git (папку `Пушки/` нужно скопировать отдельно — она в .gitignore):

```bash
# На сервере:
git clone <repo-url> /opt/museum

# С вашей машины:
scp -r ./Пушки user@YOUR_SERVER_IP:/opt/museum/
```

### Шаг 3 — Запустить

```bash
cd /opt/museum
docker compose up -d --build
```

Готово. Сайт доступен на `http://YOUR_SERVER_IP`.

Полезные команды:

```bash
docker compose logs -f          # смотреть логи
docker compose restart          # перезапустить
docker compose down             # остановить
docker compose up -d --build    # пересобрать после изменений
```

### Шаг 4 — HTTPS (если есть домен)

```bash
apt install -y certbot
# Временно остановить nginx чтобы освободить порт 80:
docker compose stop nginx

# Получить сертификат:
certbot certonly --standalone -d your-domain.com

# Добавить в nginx.conf пути к сертификатам и listen 443 ssl,
# затем снова запустить:
docker compose up -d
```

## Структура данных

Все описания хранятся в `backend/src/data.json` — 10 экспонатов с полями на RU и EN. Для редактирования данных — правьте JSON и перезапускайте контейнер бэкенда.

## API

| Метод | URL | Описание |
|---|---|---|
| GET | `/api/exhibits` | Список всех экспонатов |
| GET | `/api/exhibits?q=мортира` | Полнотекстовый поиск |
| GET | `/api/exhibits?year_from=1700&year_to=1800` | Фильтр по годам |
| GET | `/api/exhibits/:slug` | Полные данные одного экспоната |
| GET | `/api/health` | Проверка состояния |
