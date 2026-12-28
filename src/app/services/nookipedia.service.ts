import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, map, Observable, shareReplay, throwError } from 'rxjs';

import { environment } from '../../environments/environment';
import { Exhibit, Wing } from '../models/museum';
import { CargoRow, WING_SOURCES } from './nookipedia.mapper';

/** Maximum accepté par l'API. La plus grande aile compte 80 pièces. */
const MAX_ROWS = 500;

/** Réponse de l'API : soit des lignes, soit une erreur (envoyée elle aussi en HTTP 200). */
interface CargoResponse {
  cargoquery?: { title: CargoRow }[];
  error?: { code: string; info: string };
}

/** Erreur dont le `message` peut être affiché tel quel au visiteur. */
export class NookipediaError extends Error {
  override name = 'NookipediaError';
}

@Injectable({ providedIn: 'root' })
export class NookipediaService {
  private readonly http = inject(HttpClient);

  /**
   * Toutes les pièces du musée.
   * forkJoin lance les cinq requêtes en parallèle et attend les cinq réponses.
   * shareReplay garde le résultat en mémoire : un second subscribe() ne relance rien.
   * Après une erreur, rien n'est gardé : un nouveau subscribe() réessaie.
   */
  readonly exhibits$: Observable<Exhibit[]> = forkJoin([
    this.fetchWing('fish'),
    this.fetchWing('bug'),
    this.fetchWing('sea'),
    this.fetchWing('fossil'),
    this.fetchWing('art'),
  ]).pipe(
    map((wings) => wings.flat()),
    catchError((error: unknown) => throwError(() => toReadableError(error))),
    shareReplay(1),
  );

  private fetchWing(wing: Wing): Observable<Exhibit[]> {
    const { table, fields, toExhibit } = WING_SOURCES[wing];

    return this.http
      .get<CargoResponse>(environment.apiUrl, {
        // Sans clé, aucun en-tête : le navigateur envoie alors une requête simple.
        headers: environment.apiKey ? { 'X-API-KEY': environment.apiKey } : {},
        params: {
          action: 'cargoquery',
          format: 'json',
          origin: '*', // demande à MediaWiki d'autoriser l'appel depuis un autre site (CORS)
          tables: table,
          fields: fields.join(','),
          limit: MAX_ROWS,
        },
      })
      .pipe(
        map((response) => {
          if (!response.cargoquery) {
            // Le détail technique va dans `cause`, pas à l'écran.
            throw new NookipediaError('Nookipedia n’a pas pu répondre à la demande du musée.', {
              cause: response.error,
            });
          }
          return response.cargoquery.map((row) => toExhibit(row.title));
        }),
      );
  }
}

function toReadableError(error: unknown): NookipediaError {
  if (error instanceof NookipediaError) {
    return error;
  }
  return new NookipediaError(messageFor(error), { cause: error });
}

function messageFor(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'Une erreur inattendue est survenue.';
  }
  // Statut 0 : aucune réponse reçue (coupure réseau, serveur injoignable, CORS).
  if (error.status === 0) {
    // Avec une clé, c'est souvent le navigateur qui bloque : l'API n'a pas accepté l'en-tête X-API-KEY.
    if (environment.apiKey) {
      return 'Nookipedia n’a pas répondu. La clé d’API est peut-être invalide, ou la connexion coupée.';
    }
    return 'Impossible de joindre Nookipedia. Vérifiez votre connexion internet.';
  }
  if (error.status === 401 || error.status === 403) {
    return 'Nookipedia a refusé l’accès (clé d’API absente ou invalide).';
  }
  if (error.status === 429) {
    return 'Trop de demandes envoyées à Nookipedia. Réessayez dans quelques instants.';
  }
  if (error.status >= 500) {
    return 'Nookipedia est en panne pour le moment. Réessayez plus tard.';
  }
  return `Nookipedia a renvoyé une réponse inattendue (code ${error.status}).`;
}
