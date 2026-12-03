// Адрес сервера. Если VITE_API_URL не задан, сервер не нужен: все данные хранятся в браузере.
// Чтобы подключить сервер, создай файл .env: VITE_API_URL=http://localhost:3001/api
export const API_URL = import.meta.env.VITE_API_URL ?? ''
export const USE_SERVER = Boolean(API_URL)
