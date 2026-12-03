export const TODAY = 24 // «сегодня» в демо: вторник, 24 ноября 2026
export const PRICE = 150000 // цена одного урока, сум
export const MONTHS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']
export const fmt = (n) => n.toLocaleString('ru-RU')
export const initials = (name) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
