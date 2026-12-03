// Все тексты гостевого сайта на трёх языках.
// Узбекский перевод лучше показать носителю языка перед публикацией.

export const translations = {
  ru: {
    nav: { learn: 'Обучение', results: 'Результаты', teachers: 'Преподаватели', branches: 'Филиалы', faq: 'Вопросы', login: 'Войти', dark: 'Тёмная', light: 'Светлая' },
    hero: {
      title: 'Математика, которая становится понятной',
      lead: 'Занятия для школьников 5–11 классов в наших филиалах: от дробей до подготовки к экзаменам. Первая консультация бесплатная.',
      cta: 'Записаться на консультацию',
      more: 'Чему мы учим',
    },
    learn: {
      title: 'Чему мы обучаем',
      sub: 'Программа подбирается под класс и цель: закрыть пробелы, подтянуть оценки или подготовиться к экзамену.',
      items: [
        { icon: '∑', t: '5–7 классы', p: 'Дроби, проценты, первые уравнения. Возвращаем уверенность.' },
        { icon: 'x²', t: '8–9 классы', p: 'Алгебра и геометрия, подготовка к ОГЭ.' },
        { icon: '∫', t: '10–11 классы', p: 'Функции, производные, тригонометрия, вступительные экзамены.' },
        { icon: '★', t: 'Олимпиады', p: 'Нестандартные задачи для тех, кто хочет больше.' },
      ],
    },
    results: {
      title: 'Результаты наших учеников',
      sub: 'Последние тесты. Показываем имя и первую букву фамилии, и только с согласия родителей.',
      items: [
        { n: 'Азиз К.', c: '9 класс · Алгебра', score: 92 },
        { n: 'Мадина Р.', c: '6 класс · Дроби', score: 88 },
        { n: 'Сардор Б.', c: '8 класс · Геометрия', score: 85 },
        { n: 'Ясмина Х.', c: '11 класс · Тригонометрия', score: 81 },
        { n: 'Тимур С.', c: '10 класс · Функции', score: 76 },
      ],
    },
    prof: {
      title: 'Где пригодится математика',
      sub: 'Она нужна не только на уроках. Вот профессии, в которых без неё не обойтись.',
      items: ['Программист', 'Инженер', 'Врач', 'Экономист', 'Архитектор', 'Пилот', 'Аналитик данных', 'Финансист'],
    },
    stats: [
      { to: 3, suffix: '', label: 'филиала' },
      { to: 12, suffix: '', label: 'преподавателей' },
      { to: 480, suffix: '+', label: 'учеников' },
      { to: 1200, suffix: '+', label: 'выпускников' },
    ],
    reviews: {
      title: 'Отзывы',
      sub: 'Что говорят ученики и родители.',
      items: [
        { p: 'Дочь перестала бояться дробей уже через месяц.', who: 'Мама ученицы, 6 класс' },
        { p: 'С ОГЭ справился на отлично, спасибо за разборы ошибок.', who: 'Ученик, 9 класс' },
        { p: 'Объясняют так, что наконец стало понятно, откуда берутся формулы.', who: 'Ученица, 11 класс' },
      ],
    },
    about: {
      title: 'О нас',
      p: 'I Math School — школа математики для тех, кто хочет не заучивать, а понимать. Мы работаем в небольших группах, следим за посещаемостью и домашними заданиями, а родители в любой момент видят успехи ребёнка в личном кабинете.',
      points: ['Небольшие группы', 'Личный кабинет для учеников и родителей', 'Очные занятия в удобном филиале'],
    },
    sign: {
      title: 'Запишитесь на бесплатную консультацию',
      sub: 'Оставьте данные, и администратор филиала свяжется с вами.',
      name: 'Имя', surname: 'Фамилия', grade: 'Класс', age: 'Возраст', phone: 'Телефон', branch: 'Филиал',
      choose: 'Выберите', gradeWord: 'класс', submit: 'Записаться',
      errFill: 'Заполните имя, фамилию, класс и филиал',
      errAge: 'Укажите возраст от 5 до 19',
      errPhone: 'Проверьте номер телефона',
      errSend: 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.',
      ok: 'Заявка принята. Администратор филиала «{branch}» свяжется с вами (макет, данные никуда не отправляются).',
    },
    teachers: {
      title: 'Наши преподаватели',
      sub: 'Объясняют просто и держат связь с родителями.',
      items: [
        { i: 'МР', n: 'Малика Рахимова', r: 'Алгебра · 8 лет опыта' },
        { i: 'БН', n: 'Ботир Назаров', r: 'Геометрия · 6 лет опыта' },
        { i: 'НА', n: 'Нилуфар Алиева', r: 'Подготовка к экзаменам · 10 лет' },
        { i: 'ЖК', n: 'Жасур Каримов', r: 'Олимпиадная математика · 5 лет' },
      ],
    },
    branches: {
      title: 'Выберите удобный филиал',
      sub: 'Нажмите на филиал, и он подставится в форму записи.',
      items: [
        { n: 'Юнусабад', a: 'ул. Амира Темура, 12', h: 'Пн–Сб · 9:00–20:00' },
        { n: 'Чиланзар', a: 'кв. 9, дом 15', h: 'Пн–Сб · 9:00–20:00' },
        { n: 'Мирзо-Улугбек', a: 'ул. Нукус, 40', h: 'Пн–Сб · 10:00–19:00' },
      ],
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        { q: 'Как проходит бесплатная консультация?', a: 'Знакомимся, проверяем уровень и подбираем группу. Это занимает около 30 минут.' },
        { q: 'Сколько стоят занятия?', a: 'Цена зависит от формата. Точные тарифы назовёт администратор филиала на консультации.' },
        { q: 'Что, если ребёнок пропустил занятие?', a: 'Если причина уважительная, урок не списывается. Предупредите администратора заранее.' },
        { q: 'Как родители следят за успехами?', a: 'В личном кабинете виден календарь посещений, история домашек и результаты тестов.' },
        { q: 'Занятия очные или онлайн?', a: 'Очные, в наших филиалах.' },
      ],
    },
    footer: {
      about: 'Школа математики для 5–11 классов.',
      cta: 'Записаться на бесплатную консультацию',
      contacts: 'Контакты', hours: 'Ежедневно, 9:00–20:00', socials: 'Мы в соцсетях',
      copy: '© 2026 I Math School. Адреса, цифры и отзывы в макете примерные.',
    },
  },

  uz: {
    nav: { learn: 'Ta’lim', results: 'Natijalar', teachers: 'O‘qituvchilar', branches: 'Filiallar', faq: 'Savollar', login: 'Kirish', dark: 'Tungi', light: 'Kunduzgi' },
    hero: {
      title: 'Matematika tushunarli bo‘ladi',
      lead: '5–11-sinf o‘quvchilari uchun filiallarimizdagi darslar: kasrlardan imtihonga tayyorgarlikkacha. Birinchi maslahat bepul.',
      cta: 'Maslahatga yozilish',
      more: 'Nimani o‘rgatamiz',
    },
    learn: {
      title: 'Nimani o‘rgatamiz',
      sub: 'Dastur sinf va maqsadga qarab tanlanadi: bo‘shliqlarni yopish, baholarni oshirish yoki imtihonga tayyorlanish.',
      items: [
        { icon: '∑', t: '5–7-sinflar', p: 'Kasrlar, foizlar, birinchi tenglamalar. Ishonchni qaytaramiz.' },
        { icon: 'x²', t: '8–9-sinflar', p: 'Algebra va geometriya, imtihonga tayyorgarlik.' },
        { icon: '∫', t: '10–11-sinflar', p: 'Funksiyalar, hosilalar, trigonometriya, kirish imtihonlari.' },
        { icon: '★', t: 'Olimpiadalar', p: 'Ko‘proq narsa istaganlar uchun nostandart masalalar.' },
      ],
    },
    results: {
      title: 'O‘quvchilarimiz natijalari',
      sub: 'So‘nggi testlar. Ism va familiyaning birinchi harfi ko‘rsatiladi, faqat ota-onalar roziligi bilan.',
      items: [
        { n: 'Aziz K.', c: '9-sinf · Algebra', score: 92 },
        { n: 'Madina R.', c: '6-sinf · Kasrlar', score: 88 },
        { n: 'Sardor B.', c: '8-sinf · Geometriya', score: 85 },
        { n: 'Yasmina X.', c: '11-sinf · Trigonometriya', score: 81 },
        { n: 'Timur S.', c: '10-sinf · Funksiyalar', score: 76 },
      ],
    },
    prof: {
      title: 'Matematika qayerda kerak bo‘ladi',
      sub: 'U faqat darsda kerak emas. Matematikasiz bo‘lmaydigan kasblar:',
      items: ['Dasturchi', 'Muhandis', 'Shifokor', 'Iqtisodchi', 'Me’mor', 'Uchuvchi', 'Ma’lumotlar tahlilchisi', 'Moliyachi'],
    },
    stats: [
      { to: 3, suffix: '', label: 'filial' },
      { to: 12, suffix: '', label: 'o‘qituvchi' },
      { to: 480, suffix: '+', label: 'o‘quvchi' },
      { to: 1200, suffix: '+', label: 'bitiruvchi' },
    ],
    reviews: {
      title: 'Sharhlar',
      sub: 'O‘quvchilar va ota-onalar nima deydi.',
      items: [
        { p: 'Qizim bir oyda kasrlardan qo‘rqmay qo‘ydi.', who: '6-sinf o‘quvchisining onasi' },
        { p: 'Imtihonni a’lo topshirdim, xatolar tahlili uchun rahmat.', who: '9-sinf o‘quvchisi' },
        { p: 'Shunday tushuntirishadiki, formulalar qayerdan kelishi nihoyat tushunarli bo‘ldi.', who: '11-sinf o‘quvchisi' },
      ],
    },
    about: {
      title: 'Biz haqimizda',
      p: 'I Math School — yodlashni emas, tushunishni istaganlar uchun matematika maktabi. Biz kichik guruhlarda ishlaymiz, davomat va uy vazifalarini kuzatamiz, ota-onalar esa shaxsiy kabinetda farzandining yutuqlarini istalgan payt ko‘ra oladi.',
      points: ['Kichik guruhlar', 'O‘quvchilar va ota-onalar uchun shaxsiy kabinet', 'Qulay filialda yuzma-yuz darslar'],
    },
    sign: {
      title: 'Bepul maslahatga yoziling',
      sub: 'Ma’lumotlaringizni qoldiring, filial administratori siz bilan bog‘lanadi.',
      name: 'Ism', surname: 'Familiya', grade: 'Sinf', age: 'Yosh', phone: 'Telefon', branch: 'Filial',
      choose: 'Tanlang', gradeWord: 'sinf', submit: 'Yozilish',
      errFill: 'Ism, familiya, sinf va filialni to‘ldiring',
      errAge: 'Yoshni 5 dan 19 gacha ko‘rsating',
      errPhone: 'Telefon raqamini tekshiring',
      errSend: 'Arizani yuborib bo‘lmadi. Aloqani tekshirib, qayta urinib ko‘ring.',
      ok: 'Ariza qabul qilindi. «{branch}» filiali administratori siz bilan bog‘lanadi (maket, ma’lumotlar hech qayerga yuborilmaydi).',
    },
    teachers: {
      title: 'O‘qituvchilarimiz',
      sub: 'Sodda tushuntiradi va ota-onalar bilan aloqada bo‘ladi.',
      items: [
        { i: 'MR', n: 'Malika Rahimova', r: 'Algebra · 8 yillik tajriba' },
        { i: 'BN', n: 'Botir Nazarov', r: 'Geometriya · 6 yillik tajriba' },
        { i: 'NA', n: 'Nilufar Aliyeva', r: 'Imtihonga tayyorgarlik · 10 yil' },
        { i: 'JK', n: 'Jasur Karimov', r: 'Olimpiada matematikasi · 5 yil' },
      ],
    },
    branches: {
      title: 'Qulay filialni tanlang',
      sub: 'Filialni bosing, u yozilish shakliga qo‘yiladi.',
      items: [
        { n: 'Yunusobod', a: 'Amir Temur ko‘chasi, 12', h: 'Du–Sh · 9:00–20:00' },
        { n: 'Chilonzor', a: '9-kvartal, 15-uy', h: 'Du–Sh · 9:00–20:00' },
        { n: 'Mirzo Ulug‘bek', a: 'Nukus ko‘chasi, 40', h: 'Du–Sh · 10:00–19:00' },
      ],
    },
    faq: {
      title: 'Ko‘p so‘raladigan savollar',
      items: [
        { q: 'Bepul maslahat qanday o‘tadi?', a: 'Tanishamiz, darajani tekshiramiz va guruh tanlaymiz. Bu taxminan 30 daqiqa oladi.' },
        { q: 'Darslar qancha turadi?', a: 'Narx formatga bog‘liq. Aniq tariflarni maslahatda filial administratori aytadi.' },
        { q: 'Bola darsni qoldirsa-chi?', a: 'Sabab uzrli bo‘lsa, dars hisobdan chiqarilmaydi. Administratorni oldindan ogohlantiring.' },
        { q: 'Ota-onalar yutuqlarni qanday kuzatadi?', a: 'Shaxsiy kabinetda davomat kalendari, uy vazifalari tarixi va test natijalari ko‘rinadi.' },
        { q: 'Darslar yuzma-yuzmi yoki onlaynmi?', a: 'Yuzma-yuz, filiallarimizda.' },
      ],
    },
    footer: {
      about: '5–11-sinflar uchun matematika maktabi.',
      cta: 'Bepul maslahatga yozilish',
      contacts: 'Aloqa', hours: 'Har kuni, 9:00–20:00', socials: 'Ijtimoiy tarmoqlar',
      copy: '© 2026 I Math School. Manzillar, raqamlar va sharhlar maketda taxminiy.',
    },
  },

  en: {
    nav: { learn: 'Learning', results: 'Results', teachers: 'Tutors', branches: 'Branches', faq: 'FAQ', login: 'Log in', dark: 'Dark', light: 'Light' },
    hero: {
      title: 'Math that finally makes sense',
      lead: 'Lessons for grades 5–11 at our branches: from fractions to exam prep. The first consultation is free.',
      cta: 'Book a consultation',
      more: 'What we teach',
    },
    learn: {
      title: 'What we teach',
      sub: 'The program fits the grade and the goal: closing gaps, raising marks or preparing for an exam.',
      items: [
        { icon: '∑', t: 'Grades 5–7', p: 'Fractions, percents, first equations. We bring confidence back.' },
        { icon: 'x²', t: 'Grades 8–9', p: 'Algebra and geometry, exam preparation.' },
        { icon: '∫', t: 'Grades 10–11', p: 'Functions, derivatives, trigonometry, entrance exams.' },
        { icon: '★', t: 'Olympiads', p: 'Non-standard problems for those who want more.' },
      ],
    },
    results: {
      title: 'Our students’ results',
      sub: 'Latest tests. We show a first name and the initial of the surname, and only with parents’ consent.',
      items: [
        { n: 'Aziz K.', c: 'Grade 9 · Algebra', score: 92 },
        { n: 'Madina R.', c: 'Grade 6 · Fractions', score: 88 },
        { n: 'Sardor B.', c: 'Grade 8 · Geometry', score: 85 },
        { n: 'Yasmina K.', c: 'Grade 11 · Trigonometry', score: 81 },
        { n: 'Timur S.', c: 'Grade 10 · Functions', score: 76 },
      ],
    },
    prof: {
      title: 'Where math is useful',
      sub: 'It matters beyond the classroom. These careers can’t do without it.',
      items: ['Programmer', 'Engineer', 'Doctor', 'Economist', 'Architect', 'Pilot', 'Data analyst', 'Finance specialist'],
    },
    stats: [
      { to: 3, suffix: '', label: 'branches' },
      { to: 12, suffix: '', label: 'tutors' },
      { to: 480, suffix: '+', label: 'students' },
      { to: 1200, suffix: '+', label: 'graduates' },
    ],
    reviews: {
      title: 'Reviews',
      sub: 'What students and parents say.',
      items: [
        { p: 'My daughter stopped fearing fractions within a month.', who: 'Parent, grade 6' },
        { p: 'I passed the exam with top marks thanks to the mistake reviews.', who: 'Student, grade 9' },
        { p: 'They explain so well that I finally understand where formulas come from.', who: 'Student, grade 11' },
      ],
    },
    about: {
      title: 'About us',
      p: 'I Math School is a math school for those who want to understand, not memorize. We work in small groups, track attendance and homework, and parents can see their child’s progress at any time in a personal account.',
      points: ['Small groups', 'Personal account for students and parents', 'In-person lessons at a convenient branch'],
    },
    sign: {
      title: 'Book a free consultation',
      sub: 'Leave your details and the branch administrator will contact you.',
      name: 'First name', surname: 'Last name', grade: 'Grade', age: 'Age', phone: 'Phone', branch: 'Branch',
      choose: 'Choose', gradeWord: 'grade', submit: 'Book',
      errFill: 'Fill in first name, last name, grade and branch',
      errAge: 'Enter an age from 5 to 19',
      errPhone: 'Check the phone number',
      errSend: 'Could not send the request. Check your connection and try again.',
      ok: 'Request received. The “{branch}” branch administrator will contact you (mockup, nothing is sent anywhere).',
    },
    teachers: {
      title: 'Our tutors',
      sub: 'They explain simply and keep in touch with parents.',
      items: [
        { i: 'MR', n: 'Malika Rakhimova', r: 'Algebra · 8 years of experience' },
        { i: 'BN', n: 'Botir Nazarov', r: 'Geometry · 6 years of experience' },
        { i: 'NA', n: 'Nilufar Aliyeva', r: 'Exam preparation · 10 years' },
        { i: 'JK', n: 'Jasur Karimov', r: 'Olympiad math · 5 years' },
      ],
    },
    branches: {
      title: 'Choose a convenient branch',
      sub: 'Click a branch and it will be filled into the booking form.',
      items: [
        { n: 'Yunusabad', a: '12 Amir Temur St.', h: 'Mon–Sat · 9:00–20:00' },
        { n: 'Chilanzar', a: 'Block 9, building 15', h: 'Mon–Sat · 9:00–20:00' },
        { n: 'Mirzo Ulugbek', a: '40 Nukus St.', h: 'Mon–Sat · 10:00–19:00' },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'How does the free consultation work?', a: 'We meet, check the level and pick a group. It takes about 30 minutes.' },
        { q: 'How much do lessons cost?', a: 'The price depends on the format. The branch administrator will give exact rates at the consultation.' },
        { q: 'What if my child misses a lesson?', a: 'If the reason is valid, the lesson is not deducted. Please warn the administrator in advance.' },
        { q: 'How do parents follow progress?', a: 'The personal account shows the attendance calendar, homework history and test results.' },
        { q: 'Are lessons in person or online?', a: 'In person, at our branches.' },
      ],
    },
    footer: {
      about: 'A math school for grades 5–11.',
      cta: 'Book a free consultation',
      contacts: 'Contacts', hours: 'Daily, 9:00–20:00', socials: 'Follow us',
      copy: '© 2026 I Math School. Addresses, figures and reviews are sample content.',
    },
  },
}
