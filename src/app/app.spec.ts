import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { routes } from './app.routes';
import { isDaytime } from './pages/home/greeting';

describe('Navigation', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
  });

  const text = (harness: RouterTestingHarness, selector: string) =>
    harness.routeNativeElement?.querySelector(selector)?.textContent?.trim();

  it('affiche l’accueil', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(text(harness, 'h1')).toBe('Le musée de Thibou');
  });

  it('n’affiche dans une aile que ses propres pièces', async () => {
    const harness = await RouterTestingHarness.create('/musee/insectes');
    for (const request of TestBed.inject(HttpTestingController).match(() => true)) {
      const table = request.request.params.get('tables');
      request.flush({ cargoquery: [{ title: { name: `pièce ${table}` } }] });
    }
    harness.detectChanges();

    expect(text(harness, 'h1')).toBe('Insectes');
    expect(harness.routeNativeElement?.querySelectorAll('app-exhibit-card').length).toBe(1);
    expect(text(harness, 'app-exhibit-card h2')).toBe('Pièce nh_bug');

    // On coche la pièce : l'avancement suit.
    harness.routeNativeElement?.querySelector<HTMLElement>('app-exhibit-card .own')?.click();
    harness.detectChanges();
    expect(text(harness, '.progress strong')).toBe('1');
  });

  it('renvoie au guide si l’aile n’existe pas', async () => {
    await RouterTestingHarness.create('/musee/dragons');
    expect(TestBed.inject(Router).url).toBe('/musee');
  });
});

describe('isDaytime', () => {
  it('fait dormir Thibou de 8 h à 18 h', () => {
    const at = (hour: number) => isDaytime(new Date(2026, 0, 1, hour));
    expect([7, 8, 17, 18].map(at)).toEqual([false, true, true, false]);
  });
});
