export type ParamsPage = {
    id?: string | number;
};
export type PageName = 'movies' | 'movie' | 'about';
export type RenderFn = (params?: ParamsPage) => HTMLElement;
