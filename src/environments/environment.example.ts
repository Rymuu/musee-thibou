// Modèle de configuration, le seul des deux fichiers envoyé sur Git.
// `npm install` le copie en `environment.ts`, que Git ignore : c'est là qu'on met ses réglages.

export const environment = {
  /** Adresse de l'API Cargo de Nookipedia. */
  apiUrl: 'https://nookipedia.com/w/api.php',
  /** À laisser vide : l'API Cargo est publique et refuse les requêtes qui portent une clé. */
  apiKey: '',
};
