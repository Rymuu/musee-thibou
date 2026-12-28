import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../environments/environment';
import { Exhibit } from '../models/museum';
import { NookipediaError, NookipediaService } from './nookipedia.service';

const TABLES = ['nh_fish', 'nh_bug', 'nh_sea_creature', 'nh_fossil', 'nh_art'];

describe('NookipediaService', () => {
  let service: NookipediaService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(NookipediaService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const request = (table: string) => http.expectOne((req) => req.params.get('tables') === table);

  /** Répond aux cinq requêtes ; les tables non citées renvoient zéro ligne. */
  function answer(rows: Record<string, Record<string, string>> = {}) {
    for (const table of TABLES) {
      const row = rows[table];
      request(table).flush({ cargoquery: row ? [{ title: row }] : [] });
    }
  }

  it('convertit les textes de l’API en modèles typés', () => {
    let result: Exhibit[] = [];
    service.exhibits$.subscribe((exhibits) => (result = exhibits));
    answer({
      nh_fish: {
        name: 'Char',
        number: '35',
        'sell nook': '3800',
        rarity: 'Uncommon',
        'shadow size': 'Medium',
        'n m1': '0',
        'n m3': '1',
        's m9': '1',
        time: '4 PM – 9 AM',
        'time n availability': 'Mar – Jun',
        'time s availability': 'Sep – Dec',
        time2: 'All day',
        'time2 n availability': 'Sep – Nov',
        'time2 s availability': 'Mar – May',
      },
      nh_bug: { name: 'scorpion', 'sell nook': '', rarity: 'Very Common', time: 'All day' },
      nh_fossil: { name: 'amber', sell: '1200', 'fossil group': '' },
      nh_art: { name: 'Calm painting', 'has fake': '0', 'fake image url': '' },
    });

    expect(result.length).toBe(4);
    expect(result[0]).toMatchObject({
      id: 'fish:Char',
      name: 'Omble',
      englishName: 'Char',
      number: 35,
      sellPrice: 3800,
      shadowSize: 'Medium',
      months: { north: [3], south: [9] },
      hours: {
        north: '4 PM – 9 AM (Mar – Jun), All day (Sep – Nov)',
        south: '4 PM – 9 AM (Sep – Dec), All day (Mar – May)',
      },
    });
    expect(result[1]).toMatchObject({
      id: 'bug:scorpion',
      name: 'Scorpion',
      sellPrice: null,
      rarity: 'Very common',
    });
    expect(result[2]).toMatchObject({ sellPrice: 1200, group: null });
    expect(result[3]).toMatchObject({ hasFake: false, fakeRenderUrl: null });
  });

  it('ne recharge pas les données au second abonnement', () => {
    service.exhibits$.subscribe();
    answer();

    let received = false;
    service.exhibits$.subscribe(() => (received = true));
    expect(received).toBe(true); // et http.verify() confirme qu'aucune requête n'est partie
  });

  it('donne un message lisible en cas de panne réseau, puis permet de réessayer', () => {
    let error: unknown;
    service.exhibits$.subscribe({ error: (e: unknown) => (error = e) });
    request('nh_fish').error(new ProgressEvent('error'));

    expect(error).toBeInstanceOf(NookipediaError);
    expect((error as NookipediaError).message).toContain('connexion internet');

    // forkJoin a annulé les quatre autres requêtes : on les retire de la file.
    http.match(() => true);

    let received = false;
    service.exhibits$.subscribe(() => (received = true));
    answer();
    expect(received).toBe(true);
  });

  it('détecte une erreur renvoyée par l’API en HTTP 200', () => {
    let error: unknown;
    service.exhibits$.subscribe({ error: (e: unknown) => (error = e) });
    request('nh_fish').flush({ error: { code: 'db_error', info: 'Table not found' } });

    expect((error as NookipediaError).message).toContain('n’a pas pu répondre');
    http.match(() => true);
  });

  it('signale une clé refusée', () => {
    let error: unknown;
    service.exhibits$.subscribe({ error: (e: unknown) => (error = e) });
    request('nh_fish').flush('', { status: 401, statusText: 'Unauthorized' });

    expect((error as NookipediaError).message).toContain('clé d’API');
    http.match(() => true);
  });
});

describe('NookipediaService avec une clé', () => {
  const { apiKey } = environment;

  // Le service prépare ses requêtes dès sa création : la clé doit être là avant.
  beforeEach(() => (environment.apiKey = 'fausse-cle'));
  afterEach(() => (environment.apiKey = apiKey));

  it('envoie la clé, et la met en cause quand la requête est bloquée', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    let message = '';
    TestBed.inject(NookipediaService).exhibits$.subscribe({
      error: (error: NookipediaError) => (message = error.message),
    });

    const [first] = TestBed.inject(HttpTestingController).match(() => true);
    expect(first.request.headers.get('X-API-KEY')).toBe('fausse-cle');

    first.error(new ProgressEvent('error'));
    expect(message).toContain('clé d’API');
  });
});
