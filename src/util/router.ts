import { PageName, ParamsPage, RenderFn } from '../types/router.type';
import { renderHeader } from '../ui/components/header';
import { el } from './dom';

export class Router {
    private readonly app = document.querySelector<HTMLDivElement>('#app')!;
    private outlet: HTMLElement = el('main', { class: 'outlet' });
    private routes = new Map<PageName, (params?: ParamsPage) => HTMLElement>();

    constructor() {
        this.createBase();
    }
    createBase() {
        this.app.append(renderHeader(this), this.outlet);
    }

    register(name: PageName, render: RenderFn) {
        this.routes.set(name, render);
    }

    navigate(name: PageName, params?: ParamsPage): void {
        const render = this.routes.get(name);
        if (!render) {
            console.warn(`[Router] no route "${name}"`);
            return;
        }
        this.outlet.replaceChildren(render(params));
    }
}
