# Link Server

Простой сервер для динамического управления ссылками.

## Установка

```bash
npm install
```

## Запуск

```bash
npm start
```

Сервер запустится на `http://localhost:3000`

## API Endpoints

### GET `/`
Получить последнюю добавленную ссылку.

**Ответ:**
```json
{
  "url": "https://example.com"
}
```

### GET `/all`
Получить все ссылки.

**Ответ:**
```json
{
  "links": [
    { "id": 1, "url": "https://example.com", "createdAt": "2024-01-01T00:00:00.000Z" }
  ]
}
```

### GET `/:id`
Получить ссылку по ID.

**Ответ:**
```json
{
  "url": "https://example.com"
}
```

### POST `/`
Добавить новую ссылку.

**Запрос:**
```json
{
  "url": "https://example.com"
}
```

**Ответ:**
```json
{
  "message": "Link added successfully",
  "link": {
    "url": "https://example.com"
  }
}
```

### DELETE `/:id`
Удалить ссылку по ID.

## Примеры использования

### Добавить ссылку:
```bash
curl -X POST http://localhost:3000 \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

### Получить последнюю ссылку:
```bash
curl http://localhost:3000
```

### Получить все ссылки:
```bash
curl http://localhost:3000/all
```
