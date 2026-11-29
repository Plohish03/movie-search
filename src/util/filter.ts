import type { Movie, MovieFilters } from '../types/movie.type';

export const filterMovies = (movies: Movie[], filters: MovieFilters): Movie[] => {
    return movies.filter((movie) => {
        const genreOk = filters.genreIds.length === 0 || movie.genreIds.some((id) => filters.genreIds.includes(id));

        const ratingOk = filters.minRating === null || movie.rating >= filters.minRating;

        return genreOk && ratingOk;
    });
};
