import { Genre, Movie } from './../../types/movie.type';
import { ParamsPage } from '../../types/router.type';
import type { Router } from '../../util/router';
import { el } from '../../util/dom';
import { MovieApi } from '../../api/movie.api';

const api = new MovieApi();

export function renderMoviePage(router: Router, params?: ParamsPage): HTMLElement {
    const elementNotFound = el(
        'section',
        { class: 'movie-page' },
        el('h1', { class: 'movie-page__title' }, 'Фильм не найден'),
        renderBackButton(router)
    );
    const id = params?.id;
    if (!id) {
        return elementNotFound;
    }
    const movie = api.getMovieById(id);

    if (!movie) {
        return elementNotFound;
    }
    const genres = api.getGenresByIds(movie.genreIds);

    const poster = renderPoster(movie.posterUrl, movie.title);
    const content = renderContent(movie, genres, renderBackButton(router));

    return el('section', { class: 'movie-page' }, poster, content);
}
function renderContent(movie: Movie, genres: Genre[], backButton: HTMLElement): HTMLElement {
    const yearEl = el(
        'h1',
        { class: 'movie-page__title' },
        movie.title,
        ' ',
        el('span', { class: 'movie-page__year' }, `(${movie.year})`)
    );
    const tagEl = movie.tagline ? el('p', { class: 'movie-page__tagline' }, `«${movie.tagline}»`) : '';
    const metaEl = el(
        'div',
        { class: 'movie-page__meta' },
        el('span', { class: 'movie-page__rating' }, '★ ', movie.rating.toFixed(1)),
        el('span', { class: 'movie-page__meta-item' }, `${movie.runtime} мин`),
        el('span', { class: 'movie-page__meta-item' }, `Режиссёр: ${movie.director}`)
    );
    const genresEl = genres.length
        ? el(
              'div',
              { class: 'movie-page__genres' },
              ...genres.map((g) => el('span', { class: 'movie-page__genre' }, g.name))
          )
        : '';
    const descriptionEl = el(
        'section',
        {},
        el('h2', { class: 'movie-page__section-title' }, 'Описание'),
        el('p', { class: 'movie-page__overview' }, movie.overview)
    );
    const castEl = movie.cast.length
        ? el(
              'section',
              {},
              el('h2', { class: 'movie-page__section-title' }, 'В ролях'),
              el('ul', { class: 'movie-page__cast' }, ...movie.cast.map((actor) => el('li', {}, actor)))
          )
        : '';
    const content = el(
        'div',
        { class: 'movie-page__content' },
        backButton,

        yearEl,
        tagEl,
        metaEl,
        genresEl,
        descriptionEl,
        castEl
    );
    return content;
}
function renderPoster(imgSrc: string | null, alt: string) {
    const emptyNode = el('div', { class: 'movie-page__poster movie-card__poster--empty' }, 'Нет постера');
    if (!imgSrc) return emptyNode;
    const imgNode = el('img', { src: imgSrc, alt: `Постер: ${alt}` });
    const poster = el('div', { class: 'movie-page__poster' }, imgNode);

    imgNode.addEventListener('error', () => imgNode.replaceWith(emptyNode));
    return poster;
}
function renderBackButton(router: Router): HTMLElement {
    const btn = el('button', { class: 'btn btn--ghost movie-page__back', type: 'button' }, '← Назад к фильмам');
    btn.addEventListener('click', () => router.navigate('movies'));
    return btn;
}
