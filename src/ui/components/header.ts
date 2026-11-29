import { PageName, ParamsPage } from '../../types/router.type';
import { el } from '../../util/dom';
import type { Router } from '../../util/router';

const NAV_ITEMS: { page: PageName; label: string; params?: ParamsPage }[] = [
    { page: 'about', label: 'О нас' },
    { page: 'movies', label: 'Фильмы' },
    { page: 'movie', label: 'Фильм 1', params: { id: 1 } },
];

export function renderHeader(router: Router): HTMLElement {
    const logo = el(
        'button',
        { class: 'header__logo', type: 'button', 'aria-label': 'На главную' },
        el('span', { class: 'header__logo-mark' }, 'MS'),
        el('span', { class: 'header__logo-text' }, 'Movie Search')
    );
    logo.addEventListener('click', () => router.navigate('about'));

    const nav = el(
        'nav',
        { class: 'header__nav', 'aria-label': 'Основная навигация' },
        ...NAV_ITEMS.map(({ page, label, params }) => {
            const btn = el('button', { class: 'nav-link', type: 'button' }, label);
            btn.addEventListener('click', () => router.navigate(page, params));
            return btn;
        })
    );

    return el('header', { class: 'header' }, el('div', { class: 'header__inner' }, logo, nav));
}
