import { el } from '../../util/dom';
import type { Router } from '../../util/router';

export const renderMoviesPage = (router: Router) => {
    console.log(router);

    return el('div', {}, 'страница фильмов');
};
