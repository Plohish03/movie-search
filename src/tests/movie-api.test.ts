import { describe, it, expect, beforeEach } from 'vitest';
import { MovieApi } from '../api/movie.api';
import type { Database } from '../types/movie.type';

const fakeDb: Database = {
    genres: [
        { id: 1, name: 'Боевик' },
        { id: 2, name: 'Фантастика' },
        { id: 4, name: 'Драма' },
    ],
    movies: [
        {
            id: 1,
            title: 'Матрица',
            tagline: 'Добро пожаловать в реальный мир.',
            overview: 'Программист узнаёт правду.',
            posterUrl: null,
            year: 1999,
            rating: 8.7,
            runtime: 136,
            genreIds: [1, 2],
            director: 'Вачовски',
            cast: ['Киану Ривз'],
        },
        {
            id: 2,
            title: 'Начало',
            tagline: 'Твой разум — место преступления.',
            overview: 'Вор проникает в сны.',
            posterUrl: null,
            year: 2010,
            rating: 8.8,
            runtime: 148,
            genreIds: [1, 2],
            director: 'Нолан',
            cast: ['ДиКаприо'],
        },
        {
            id: 3,
            title: 'Форрест Гамп',
            tagline: 'Мир уже не будет прежним.',
            overview: 'История простодушного человека.',
            posterUrl: null,
            year: 1994,
            rating: 8.8,
            runtime: 142,
            genreIds: [4],
            director: 'Земекис',
            cast: ['Том Хэнкс'],
        },
    ],
};

describe('MovieApi', () => {
    let movieApi: MovieApi;

    beforeEach(() => {
        movieApi = new MovieApi(fakeDb);
    });

    describe('getMovies', () => {
        it('возвращает все фильмы', () => {
            const movies = movieApi.getMovies();
            expect(movies).toHaveLength(3);
            expect(movies.map((m) => m.id)).toEqual([1, 2, 3]);
        });

        it('возвращает ссылку на тот же массив (не копию)', () => {
            expect(movieApi.getMovies()).toBe(fakeDb.movies);
        });
    });

    describe('getFilters', () => {
        it('возвращает все жанры', () => {
            const genres = movieApi.getFilters();
            expect(genres).toHaveLength(3);
            expect(genres[0]).toEqual({ id: 1, name: 'Боевик' });
        });
    });

    describe('getMovieById', () => {
        it('находит фильм по числовому id', () => {
            const movie = movieApi.getMovieById(1);
            expect(movie).not.toBeNull();
            expect(movie?.title).toBe('Матрица');
        });

        it('находит фильм по строковому id', () => {
            const movie = movieApi.getMovieById('2');
            expect(movie?.title).toBe('Начало');
        });

        it('возвращает null, если фильма нет', () => {
            expect(movieApi.getMovieById(999)).toBeNull();
        });

        it('возвращает null на пустую строку', () => {
            expect(movieApi.getMovieById('')).toBeNull();
        });
    });

    describe('getGenreById', () => {
        it('находит жанр по id', () => {
            expect(movieApi.getGenreById(2)).toEqual({ id: 2, name: 'Фантастика' });
        });

        it('возвращает null, если жанра нет', () => {
            expect(movieApi.getGenreById(999)).toBeNull();
        });
    });
    describe('getGenresByIds', () => {
        it('возвращает жанры по массиву id', () => {
            const result = movieApi.getGenresByIds([1, 2]);
            expect(result).toEqual([
                { id: 1, name: 'Боевик' },
                { id: 2, name: 'Фантастика' },
            ]);
        });

        it('возвращает пустой массив на пустой вход', () => {
            expect(movieApi.getGenresByIds([])).toEqual([]);
        });

        it('не дублирует жанры при повторяющихся id', () => {
            const result = movieApi.getGenresByIds([1, 1, 2]);
            expect(result).toHaveLength(2);
        });
    });
    describe('searchMovie', () => {
        it('находит фильм по точному названию', () => {
            const result = movieApi.searchMovie('Матрица');
            expect(result).toHaveLength(1);
            expect(result?.[0].title).toBe('Матрица');
        });

        it('находит фильм по подстроке', () => {
            const result = movieApi.searchMovie('атри');
            expect(result).toHaveLength(1);
            expect(result?.[0].id).toBe(1);
        });

        it('регистронезависимый поиск', () => {
            const lower = movieApi.searchMovie('матрица');
            const upper = movieApi.searchMovie('МАТРИЦА');
            const mixed = movieApi.searchMovie('МаТрИцА');
            expect(lower).toHaveLength(1);
            expect(upper).toHaveLength(1);
            expect(mixed).toHaveLength(1);
        });

        it('находит несколько фильмов по общей подстроке', () => {
            const result = movieApi.searchMovie('а');
            expect(result).toHaveLength(3);
        });

        it('возвращает пустой массив, если ничего не найдено', () => {
            const result = movieApi.searchMovie('несуществующий фильм');
            expect(result).toEqual([]);
        });

        it('пустая строка возвращает все фильмы (includes("") === true)', () => {
            const result = movieApi.searchMovie('');
            expect(result).toHaveLength(3);
        });
    });
});
