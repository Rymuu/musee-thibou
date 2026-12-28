import { inject } from '@angular/core';
import { CanActivateFn, ResolveFn, Router, Routes } from '@angular/router';

import { WINGS } from './models/wings';
import { Home } from './pages/home/home';

/** Une aile qui n'existe pas (/musee/dragons) renvoie au guide. */
const knownWing: CanActivateFn = (route) =>
  WINGS.some((wing) => wing.slug === route.params['slug']) ||
  inject(Router).createUrlTree(['/musee']);

const SITE = 'Le musée de Thibou';

/** Le titre de l'onglet, aussi lu par les lecteurs d'écran à chaque changement de page. */
const wingTitle: ResolveFn<string> = (route) =>
  `${WINGS.find((wing) => wing.slug === route.params['slug'])?.label} – ${SITE}`;

export const routes: Routes = [
  { path: '', title: SITE, component: Home },
  // Chargées seulement quand on y va, comme un dynamic import() dans Next.js.
  {
    path: 'musee',
    title: `Guide du musée – ${SITE}`,
    loadComponent: () => import('./pages/museum/museum').then((m) => m.Museum),
  },
  {
    path: 'musee/:slug',
    title: wingTitle,
    canActivate: [knownWing],
    loadComponent: () => import('./pages/wing/wing').then((m) => m.WingPage),
  },
  { path: '**', redirectTo: '' },
];
