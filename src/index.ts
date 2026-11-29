import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/header.css';
import './styles/movies.css';
import './global.css';
import './styles/movie.css';
import './styles/about.css';

import { renderAboutPage } from './ui/pages/about';
import { renderMoviePage } from './ui/pages/movie';
import { renderMoviesPage } from './ui/pages/movies';
import { Router } from './util/router';

const router = new Router();

router.register('movies', () => renderMoviesPage(router));
router.register('about', () => renderAboutPage(router));

router.register('movie', (params) => renderMoviePage(router, params));

router.navigate('about');
