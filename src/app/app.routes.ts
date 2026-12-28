import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';

import { WINGS } from './models/wings';
import { Home } from './pages/home/home';

/** Une aile qui n'existe pas (/musee/dragons) renvoie au guide. */
const knownWing: CanActivateFn = (route) =>
  WINGS.some((wing) => wing.slug === route.params['slug']) ||
  inject(Router).createUrlTree(['/musee']);

export const routes: Routes = [
  { path: '', component: Home },
  // Chargées seulement quand on y va, comme un dynamic import() dans Next.js.
  { path: 'musee', loadComponent: () => import('./pages/museum/museum').then((m) => m.Museum) },
  {
    path: 'musee/:slug',
    canActivate: [knownWing],
    loadComponent: () => import('./pages/wing/wing').then((m) => m.WingPage),
  },
  { path: '**', redirectTo: '' },
];
