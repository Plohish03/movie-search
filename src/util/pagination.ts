import type { Movie } from '../types/movie.type';

export const pagination = (movies: Movie[], page: number, limit: number): Movie[] => {
    const start = (page - 1) * limit;
    const end = start + limit;

    return movies.slice(start, end);
};
