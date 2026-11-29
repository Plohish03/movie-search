import { el } from '../../util/dom';
import type { Router } from '../../util/router';
import { MovieApi } from '../../api/movie.api';
import { pagination } from '../../util/pagination';
import { filterMovies } from '../../util/filter';
import type { Movie, MovieFilters } from '../../types/movie.type';

const LIMIT = 10;

export const renderMoviesPage = (router: Router) => {
    const api = new MovieApi();
    const allMovies = api.getMovies();

    let page = 1;
    const filters: MovieFilters = { genreIds: [], minRating: null };

    const listEl = el('div', { class: 'movies-list' });
    const paginationEl = el('div', { class: 'pagination' });
    const genres = api.getFilters();

    const genresEl = el(
        'div',
        { class: 'filters__genres' },
        ...genres.map((genre) => {
            const checkbox = el('input', { type: 'checkbox', value: String(genre.id) });
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    filters.genreIds.push(genre.id);
                } else {
                    filters.genreIds = filters.genreIds.filter((id) => id !== genre.id);
                }
                page = 1;
                update();
            });
            return el('label', { class: 'filters__genre' }, checkbox, genre.name);
        })
    );

    const ratingSelect = el(
        'select',
        { class: 'filters__rating' },
        el('option', { value: '' }, 'Любой рейтинг'),
        el('option', { value: '7' }, 'от 7'),
        el('option', { value: '8' }, 'от 8'),
        el('option', { value: '9' }, 'от 9')
    );
    ratingSelect.addEventListener('change', () => {
        filters.minRating = ratingSelect.value === '' ? null : Number(ratingSelect.value);
        page = 1;
        update();
    });

    const filtersEl = el('div', { class: 'filters' }, genresEl, ratingSelect);

    const createEmptyPoster = (): HTMLElement =>
        el('div', { class: 'movie-card__poster movie-card__poster--empty' }, 'Нет постера');

    const createPoster = (movie: Movie): HTMLElement => {
        if (movie.posterUrl === null) return createEmptyPoster();

        const img = el('img', {
            class: 'movie-card__poster',
            src: movie.posterUrl,
            alt: movie.title,
            loading: 'lazy',
        });
        img.addEventListener('error', () => img.replaceWith(createEmptyPoster()));
        return img;
    };

    const createCard = (movie: Movie): HTMLElement => {
        const card = el(
            'article',
            { class: 'movie-card' },
            createPoster(movie),
            el(
                'div',
                { class: 'movie-card__body' },
                el('h3', {}, movie.title),
                el('p', {}, `Год: ${movie.year}`),
                el('p', { class: 'movie-card__rating' }, `Рейтинг: ${movie.rating}`)
            )
        );
        card.addEventListener('click', () => router.navigate('movie', { id: movie.id }));
        return card;
    };

    const update = () => {
        const filtered = filterMovies(allMovies, filters);

        if (filtered.length === 0) {
            listEl.replaceChildren(el('p', { class: 'movies-empty' }, 'Ничего не найдено'));
            paginationEl.replaceChildren();
            return;
        }

        const totalPages = Math.ceil(filtered.length / LIMIT);
        const current = pagination(filtered, page, LIMIT);

        listEl.replaceChildren(...current.map(createCard));
        renderPagination(totalPages);
    };
    const renderPagination = (totalPages: number) => {
        const prevBtn = el('button', { class: 'btn btn--ghost', type: 'button' }, 'Назад');
        const nextBtn = el('button', { class: 'btn btn--ghost', type: 'button' }, 'Вперёд');
        const info = el('span', {}, `Страница ${page} из ${totalPages}`);

        prevBtn.disabled = page <= 1;
        nextBtn.disabled = page >= totalPages;

        prevBtn.addEventListener('click', () => {
            page -= 1;
            update();
        });
        nextBtn.addEventListener('click', () => {
            page += 1;
            update();
        });

        paginationEl.replaceChildren(prevBtn, info, nextBtn);
    };

    update();
    return el('div', { class: 'movies-page' }, filtersEl, listEl, paginationEl);
};
