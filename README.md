# React Projects 🚀

Учебная коллекция из 26 проектов на **React + Vite** — от первого компонента и `useState` до контекста, `useReducer`, WebSocket и `react-hook-form`. Каждый проект находится в отдельной папке `ViteReactJS1`–`ViteReactJS26`.

## 📚 Содержание проектов

| Проект | Тема |
|--------|------|
| [ViteReactJS1](ViteReactJS1) | Первый компонент: `useState`, рендер `h1`, комментарии про state и hooks |
| [ViteReactJS2](ViteReactJS2) | Композиция компонентов: визитка из `Header` + `PersonalInfo` + `ContactDetails` |
| [ViteReactJS3](ViteReactJS3) | Переиспользуемый компонент `MyButton` — несколько экземпляров |
| [ViteReactJS4](ViteReactJS4) | Визитка с фото: добавляем компонент `Photos` |
| [ViteReactJS5](ViteReactJS5) | Страница рецепта: `Ingredients`, `Steps`, `VideoRecipe`, стили в `components/styles` |
| [ViteReactJS6](ViteReactJS6) | **Props**: одна кнопка `MyButton` с разными `color` / `width` / `text` |
| [ViteReactJS7](ViteReactJS7) | Props + массивы: компонент `City` с фактами о городах + визитка |
| [ViteReactJS8](ViteReactJS8) | Объекты props и spread: макет «Fortnite» с меню и колбэками |
| [ViteReactJS9](ViteReactJS9) | **useEffect**: авто-загрузка комментариев JSONPlaceholder каждую секунду |
| [ViteReactJS10](ViteReactJS10) | `useEffect` + `setInterval`: случайный песик из Dog CEO API каждую секунду |
| [ViteReactJS11](ViteReactJS11) | **Формы**: контейнер формы `FormContainer` |
| [ViteReactJS12](ViteReactJS12) | Форма оформления заказа `CheckoutForm` |
| [ViteReactJS13](ViteReactJS13) | **Рендер списков**: вывод массива через `items.map` |
| [ViteReactJS14](ViteReactJS14) | Модель данных: класс `Person` и список контактов |
| [ViteReactJS15](ViteReactJS15) | **CRUD контактов**: fetch `randomuser.me`, редактирование в модалке, добавление и удаление |
| [ViteReactJS16](ViteReactJS16) | **React Portals**: модальное окно `Dialog` в `#modal-root` |
| [ViteReactJS17](ViteReactJS17) | Компонент `UserList` — список пользователей |
| [ViteReactJS18](ViteReactJS18) | **WebSocket**: панель сообщений (Postman Echo), счётчик непрочитанных, `document.title`, лог событий |
| [ViteReactJS19](ViteReactJS19) | **useReducer**: счётчик с `dispatch` (INCREMENT / DECREMENT / RESET) |
| [ViteReactJS20](ViteReactJS20) | Базовый шаблон Vite (vanilla JS, без React) — стартовая точка сборки |
| [ViteReactJS21](ViteReactJS21) | **useContext**: переключение светлой/тёмной темы приложения |
| [ViteReactJS22](ViteReactJS22) | Context + кастомный хук `useAuth`: вход, регистрация, гость, экраны и темы |
| [ViteReactJS23](ViteReactJS23) | **API + fetch**: поиск изображений Pixabay с состояниями loading / error (ключ задаётся в `.env.local`) |
| [ViteReactJS24](ViteReactJS24) | NASA Images API: «Cosmic Explorer» — галерея из 10 космических снимков |
| [ViteReactJS25](ViteReactJS25) | Props + `useState`: карточка игры с отзывами (показать/скрыть) |
| [ViteReactJS26](ViteReactJS26) | **react-hook-form**: форма отзыва с валидацией (email, длина текста) |

## 🎓 Материалы курса

Презентации курса лежат в папке [React/](React):

| # | Тема |
|---|------|
| 1 | React Intro |
| 2 | Functional Components |
| 4 | Rendering, CSS-in-JS |
| 5 | Fragments, Portals, Refs |
| 6 | Side Effects, Context API |
| 7 | Server |
| 8 | Routing |
| 9 | Testing |
| 10 | Redux |
| 11 | Class Components |
| 12 | Exam |

> 📌 React — это **библиотека, а не фреймворк**: она даёт готовые инструменты, но структуру приложения и способы их применения разработчик решает сам.

## 📁 Структура проекта

Каждая папка `ViteReactJSN` — это отдельное Vite-приложение:
- `index.html` — точка входа
- `src/main.jsx` — монтирование приложения
- `src/App.jsx` — корневой компонент
- `src/components/` — компоненты проекта
- `package.json`, `vite.config.js` — зависимости и конфигурация Vite

## 🛠 Как запустить проект

```bash
cd ViteReactJSN
npm install
npm run dev   # dev-сервер Vite
npm run build # production-сборка
```

## 🔗 Полезные ресурсы

- [React Samurai Way — IT Incubator](https://it-incubator.io/free-courses/front-end/samurai-way/reactjs_lesson1)
- [W3Schools React](https://www.w3schools.com/react/default.asp) · [React книга (UA)](https://w3schoolsua.github.io/react/index.html)
- [Официальная документация react.dev](https://uk.react.dev/learn)
- [Видеокурс React Essential (ITVDN)](https://itvdn.com/ua/video/react-essential-ua)
