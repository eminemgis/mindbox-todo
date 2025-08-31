# Инструкции по деплою

## GitHub Pages

### 1. Подготовка репозитория

1. Создайте новый репозиторий на GitHub
2. Клонируйте репозиторий локально
3. Скопируйте все файлы проекта в папку репозитория

### 2. Настройка package.json

Обновите `homepage` в `package.json` на ваш репозиторий:

```json
{
  "homepage": "https://your-username.github.io/your-repo-name"
}
```

### 3. Деплой

```bash
# Установите зависимости
npm install

# Соберите проект
npm run build

# Деплой на GitHub Pages
npm run deploy
```

### 4. Настройка GitHub Pages

1. Перейдите в Settings репозитория
2. В разделе Pages выберите Source: "Deploy from a branch"
3. Выберите ветку `gh-pages` и папку `/ (root)`
4. Сохраните настройки

## Vercel

### 1. Подготовка

1. Зарегистрируйтесь на [vercel.com](https://vercel.com)
2. Подключите ваш GitHub репозиторий

### 2. Автоматический деплой

Vercel автоматически:

- Определит, что это React приложение
- Соберет проект
- Развернет его

### 3. Ручной деплой

```bash
# Установите Vercel CLI
npm i -g vercel

# Деплой
vercel
```

## Netlify

### 1. Подготовка

1. Зарегистрируйтесь на [netlify.com](https://netlify.com)
2. Подключите ваш GitHub репозиторий

### 2. Настройка сборки

- Build command: `npm run build`
- Publish directory: `build`

### 3. Автоматический деплой

Netlify автоматически развернет приложение при каждом push в main ветку.

## Firebase Hosting

### 1. Установка Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Инициализация

```bash
firebase login
firebase init hosting
```

### 3. Настройка

- Public directory: `build`
- Single-page app: `Yes`
- GitHub Actions: `No`

### 4. Деплой

```bash
npm run build
firebase deploy
```

## Общие рекомендации

### Перед деплоем

1. Убедитесь, что все тесты проходят: `npm test`
2. Проверьте сборку: `npm run build`
3. Протестируйте локально: `npm start`

### После деплоя

1. Проверьте, что приложение работает
2. Протестируйте все функции
3. Убедитесь, что стили загружаются корректно

### Troubleshooting

- **404 ошибки**: Проверьте настройки роутинга для SPA
- **Проблемы со стилями**: Убедитесь, что CSS файлы загружаются
- **Проблемы с TypeScript**: Проверьте, что сборка прошла успешно
