export interface Genre {
    id: number;
    name: string;
}

export interface Movie {
    id: number;
    title: string;
    tagline: string;
    overview: string;
    posterUrl: string | null;
    year: number;
    rating: number;
    runtime: number;
    genreIds: number[];
    director: string;
    cast: string[];
}

export interface Database {
    genres: Genre[];
    movies: Movie[];
}

export interface MovieFilters {
    genreIds: number[];
    minRating: number | null;
}
