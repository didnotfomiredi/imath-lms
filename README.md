# I Math School: гостевой сайт и кабинеты (шаг 2)

Файлы кладутся в проект Vite (шаблон `react`, JavaScript).

## Команды
```bash
npm create vite@latest imath-lms -- --template react
cd imath-lms
npm install
npm install react-router-dom axios
```
Потом скопируй папку `src/` из архива в проект поверх существующей и удали `src/App.css`.
В `index.html` поменяй `<title>` и добавь шрифт:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600&display=swap" rel="stylesheet" />
```
Запуск:
```bash
npm run dev
npm run lint
```

## Демо-аккаунты (пароль у всех `demo1234`)
| Логин | Роль | Адрес |
|---|---|---|
| azizk | Ученик | /student |
| dilnoza | Родитель | /parent |
| malika | Преподаватель | /teacher |
| admin | Админ | /admin |

## Как устроено
- `src/auth/` вход и роль, `src/routes/ProtectedRoute.jsx` пускает на страницу только нужную роль.
- `src/store/` общие данные для всех ролей (пока в localStorage браузера). Отметка учителя видна ученику и родителю, оплата админа меняет остаток уроков, заявка с сайта попадает к админу.
- `src/store/seed.js` начальные данные. Когда появится сервер, их заменят запросы GET/POST/PUT/DELETE (axios и fetch).
- `src/lib/exercises.js` генератор примеров. Позже примеры будут приходить из PDF через сервер.
- Кнопка «Сбросить демо» в шапке кабинета возвращает исходные данные.

## Что пока условно
- Проверка пароля в коде, данные в браузере, загрузка PDF и «ИИ» имитируются.
- Кабинеты на русском, гостевой сайт на трёх языках.
