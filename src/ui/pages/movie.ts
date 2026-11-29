import { MovieApi } from '../../api/movie.api';
import { ParamsPage } from '../../types/router.type';
import { el } from '../../util/dom';

export const renderMoviePage = (params?: ParamsPage) => {
    const pageEl = el('div', {});
    if (!params?.id) {
        pageEl.innerText = 'ошибка при получении id';
        return pageEl;
    }

    const api = new MovieApi();
    const data = api.getMovieById(params.id);
    if (!data) {
        pageEl.innerText = 'фильма не найден';
        return pageEl;
    }
    return el('div', {}, `страница фильма ${params.id} - ${data.title}`);
};
