import type { Router } from '../../util/router';
import { el } from '../../util/dom';
import { CONSTANT_INFO_ABOUT } from '../../mocks/about-info';
import { Member } from '../../types/about.type';

export function renderAboutPage(router: Router): HTMLElement {
    return el(
        'section',
        { class: 'about' },

        el(
            'div',
            { class: 'about__hero' },
            el('h1', { class: 'about__title' }, 'Movie ', el('span', { class: 'about__title-accent' }, 'Search')),
            el('p', { class: 'about__subtitle' }, CONSTANT_INFO_ABOUT.subtitle),
            el('div', { class: 'about__actions' }, renderPrimaryButton(router))
        ),

        /* ─── О магазине ─── */
        el(
            'section',
            {},
            el('h2', { class: 'about__section-title' }, 'О проекте'),
            el('div', { class: 'about__text' }, ...CONSTANT_INFO_ABOUT.about_text.map((text) => el('p', {}, text)))
        ),

        /* ─── Команда ─── */
        el(
            'section',
            {},
            el('h2', { class: 'about__section-title' }, 'Команда'),
            el('p', { class: 'about__section-lead' }, 'Над проектом работали:'),
            el('div', { class: 'about__team' }, ...CONSTANT_INFO_ABOUT.team.map(renderTeamCard))
        ),

        /* ─── Стек ─── */
        el(
            'section',
            {},
            el('h2', { class: 'about__section-title' }, 'Технологии'),
            el(
                'div',
                { class: 'about__stack' },
                ...CONSTANT_INFO_ABOUT.stack.map((tech) => el('span', { class: 'about__stack-item' }, tech))
            )
        )
    );
}

function renderPrimaryButton(router: Router): HTMLElement {
    const btn = el('button', { class: 'btn btn--primary', type: 'button' }, 'Смотреть фильмы');
    btn.addEventListener('click', () => router.navigate('movies'));
    return btn;
}

function renderTeamCard(member: Member): HTMLElement {
    const githubLink = el(
        'a',
        {
            class: 'team-card__github',
            href: `https://github.com/${member.gitHub}`,
            target: '_blank',
        },
        el('span', { class: 'team-card__github-icon' }, '⌥'),
        `@${member.gitHub}`
    );
    const contribution = el(
        'div',
        { class: 'team-card__contribution' },
        el('span', { class: 'team-card__contribution-label' }, 'Вклад в проект'),
        el('p', { class: 'team-card__contribution-text' }, member.contribution)
    );
    return el(
        'article',
        { class: 'team-card' },
        el('div', { class: 'team-card__avatar', 'aria-hidden': 'true' }, member.name[0]),
        el('h3', { class: 'team-card__name' }, member.name),
        el('p', { class: 'team-card__role' }, member.role),
        githubLink,
        contribution
    );
}
