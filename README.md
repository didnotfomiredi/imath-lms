# I Math School: гостевой сайт, кабинеты и сервер (шаг 3)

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
## Запуск без сервера (по умолчанию)
```bash
npm run dev
npm run lint
```
Сервер не нужен: все данные хранятся в браузере (localStorage). Заявки с сайта попадают к админу в том же браузере.

## Запуск с сервером (необязательно)
Создай файл `.env` рядом с `package.json` со строкой `VITE_API_URL=http://localhost:3001/api`, потом два терминала.
Терминал 1, сервер:
```bash
cd server
npm install
npm start
```
Проверка: открой http://localhost:3001/api/health, должно быть `{"ok":true}`.

Терминал 2, сайт:
```bash
npm run dev
npm run lint
```
Если `VITE_API_URL` не задан, приложение работает без сервера.

## Демо-аккаунты (пароль у всех `demo1234`)
| Логин | Роль | Адрес |
|---|---|---|
| azizk | Ученик | /student |
| dilnoza | Родитель | /parent |
| malika | Преподаватель | /teacher |
| admin | Админ | /admin |

## Как устроено
- `src/auth/` вход и роль, `src/routes/ProtectedRoute.jsx` пускает на страницу только нужную роль.
- `server/index.js` сервер на Express. Данные лежат в `server/data.json` (файл создаётся сам).
- `src/api/` запросы к серверу: `dbApi.js` на **fetch** (общие данные школы), `requestsApi.js` и `http.js` на **axios** (заявки).
- `src/store/` общие данные для всех ролей. Без сервера лежат в localStorage, с сервером берутся оттуда и каждые 5 секунд проверяются на изменения. Если сервер пропал, работает локально и досылает изменения, когда связь вернётся.
- `src/store/seed.js` начальные данные: при первом запуске они отправляются на сервер.
- `src/lib/exercises.js` генератор примеров. Позже примеры будут приходить из PDF через сервер.
- Кнопка «Сбросить демо» в шапке кабинета возвращает исходные данные.

## Что есть на сервере (CRUD, только если подключаешь сервер)
| Метод | Адрес | Что делает |
|---|---|---|
| GET | /api/health | проверка, что сервер жив |
| GET | /api/db | общие данные школы |
| PUT | /api/db | сохранить общие данные |
| GET | /api/requests | список заявок (админ) |
| POST | /api/requests | новая заявка (форма на сайте, fetch) |
| PUT | /api/requests/:id | сменить статус заявки (админ, axios) |
| DELETE | /api/requests/:id | удалить заявку (админ, axios) |

Заявки проходят весь путь: форма на сайте, затем POST на сервер, затем у админа GET, PUT и DELETE.
Остальные данные (ученики, оплата, задания) пока сохраняются целиком через PUT /api/db. Следующий шаг: разнести их на отдельные адреса (/api/students и т. д.).

## Что пока условно
- Проверка пароля в коде, настоящие токены и роли на сервере ещё не сделаны: любой, кто знает адрес сервера, может читать и менять данные.
- Загрузка PDF и «ИИ» имитируются.
- Кабинеты на русском, гостевой сайт на трёх языках.
   