# I Math School: гостевой сайт (шаг 1)

Эти файлы кладутся в проект Vite (шаблон `react`, JavaScript).

## Что сделать
1. Создай проект и поставь пакеты:
   ```bash
   npm create vite@latest imath-lms -- --template react
   cd imath-lms
   npm install
   npm install react-router-dom axios
   ```
2. Скопируй папку `src/` из этого архива в проект поверх существующей (замени файлы).
3. Удали из `src/` ненужное: `App.css` и папку `assets/` (если не нужна).
4. В `index.html` в `<head>` добавь шрифт и поменяй заголовок:
   ```html
   <title>I Math School</title>
   <link rel="preconnect" href="https://fonts.googleapis.com" />
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
   <link href="https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600&display=swap" rel="stylesheet" />
   ```
5. Запусти:
   ```bash
   npm run dev
   npm run lint
   ```

## Что внутри
- `/` гостевой сайт, `/login` пока заглушка.
- Темы (тёмная и светлая) и языки (RU, UZ, EN) запоминаются в браузере.
- Все тексты в `src/i18n/translations.js`.
- Форма записи пока ничего не отправляет: место для запроса к серверу помечено комментарием в `ConsultForm.jsx`.
- Узбекский перевод стоит показать носителю языка.
