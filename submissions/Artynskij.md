# Сдача проекта Movie Search

## Участники

-   **Artynskij / [Artynskij](https://github.com/Artynskij)**
-   **Plohish03 / [Plohish03](https://github.com/Plohish03)** (напарник)

## О приложении

**Movie Search** — небольшой каталог фильмов на чистом TypeScript без UI-фреймворков.
Бэкенда нет: данные лежат в моках, всё работает в браузере.

Возможности:

-   адаптивная сетка карточек фильмов (постер, название, год, рейтинг);
-   пагинация по 10 фильмов на странице;
-   фильтрация по жанрам (мультивыбор) и минимальному рейтингу;
-   страница фильма с полной информацией (постер, год, рейтинг, длительность,
    режиссёр, жанры, описание, актёры);
-   страница «О нас»;
-   заглушка «Нет постера», если изображение отсутствует или не загрузилось.

Стек: TypeScript 5 (строгий режим), Webpack 5, Vitest, ESLint + Prettier,
Husky + lint-staged, `gh-pages`, CSS с BEM-именованием и дизайн-токенами.

## Мои задачи

-   роутер (`Router`: `register` / `navigate`);
-   API-слой — класс `MovieApi` (`getMovies`, `getMovieById`, `getFilters`,
    `getGenreById`, `getGenresByIds`);
-   страница фильма (`ui/pages/movie.ts`) — карточка фильма и обработка
    случая «фильм не найден» с кнопкой возврата;
-   страница «О нас» (`ui/pages/about.ts`) и тексты для неё (`mocks/about-info.ts`);
-   дизайн-система: токены (`styles/tokens.css`), общие компоненты
    (`styles/components.css` — кнопки, ссылки навигации) и шапка
    (`ui/components/header.ts`, `styles/header.css`).

## Ссылки

-   **Деплой:** https://plohish03.github.io/movie-search/
-   **Общий репозиторий:** https://github.com/Plohish03/movie-search
-   **Доска задач:** https://github.com/users/Plohish03/projects/4/views/1
-   **Интервью в роли кандидата:** https://drive.google.com/drive/folders/1xp8KoMK_FsrFjNSOmBqZEGUlbfFvry8g?usp=drive_link

## Примечание

Видео интервью доступно по ссылке выше; проверены звук, изображение экрана
и доступность ссылок для человека вне команды.
