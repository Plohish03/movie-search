import { db as defaultDb } from '../mocks/movies';
import { Database, Genre, Movie } from '../types/movie.type';

export class MovieApi {
    constructor(private readonly dbData: Database = defaultDb) {}
    getMovies(): Movie[] {
        return this.dbData.movies;
    }
    getFilters(): Genre[] {
        return this.dbData.genres;
    }
    getMovieById(id: number | string): Movie | null {
        const movie = this.dbData.movies.find((item) => item.id === Number(id));
        if (!movie) return null;
        return movie;
    }
    getGenreById(id: number): Genre | null {
        const genre = this.dbData.genres.find((item) => item.id === id);
        if (!genre) return null;
        return genre;
    }
    searchMovie(str: string): Movie[] | null {
        const movies = this.dbData.movies.filter((item) => {
            const title = item.title.toLocaleLowerCase();
            const found = title.includes(str.toLocaleLowerCase());
            return found;
        });
        return movies;
    }
}
