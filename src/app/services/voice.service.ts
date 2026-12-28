import { Injectable, signal } from '@angular/core';

const MUTED_KEY = 'musee-thibou.muted';

/** LE réglage de la voix, en hertz : plus grand = plus aigu. */
const BASE_PITCH = 420;

/** Les deux résonances de la bouche qui distinguent chaque son, en hertz. */
const VOWEL_SOUNDS: Record<string, [number, number]> = {
  a: [950, 1600],
  e: [560, 2250],
  i: [430, 2800],
  o: [560, 1080],
  u: [430, 2150],
  y: [430, 2800],
  // Les voyelles qui s'écrivent avec plusieurs lettres.
  ou: [430, 900],
  ai: [630, 2250],
  ei: [630, 2250],
  au: [500, 950],
  ea: [500, 950],
  eu: [500, 1750],
};
const HUMMED: [number, number] = [420, 1350];

/** Consonnes soufflées (bruit) ; les autres sont fredonnées. */
const BREATHY = /[cfhjkpqstxz]/;

/**
 * Voix « bla-bla » façon Animal Crossing : une petite syllabe par groupe de voyelles,
 * fabriquée en direct avec la Web Audio API (aucun son extrait du jeu).
 */
@Injectable({ providedIn: 'root' })
export class VoiceService {
  private context?: AudioContext;
  private noise?: AudioBuffer;
  /** Tous les sons passent par ici : le débrancher les coupe d'un coup. */
  private output?: GainNode;
  private readonly mutedState = signal(localStorage.getItem(MUTED_KEY) === 'true');

  /** Lecture seule pour les composants : seul le service change la valeur. */
  readonly muted = this.mutedState.asReadonly();

  toggleMuted(): void {
    this.mutedState.update((muted) => !muted);
    localStorage.setItem(MUTED_KEY, String(this.muted()));
    if (this.muted()) {
      this.stop();
    }
  }

  /** À appeler pendant un clic : avant ça, les navigateurs interdisent tout son. */
  unlock(): void {
    if (typeof AudioContext === 'undefined') {
      return;
    }
    this.context ??= new AudioContext();
    this.noise ??= createNoise(this.context);
    void this.context.resume();
  }

  /** Coupe net la voix, par exemple quand on quitte la conversation. */
  stop(): void {
    this.output?.disconnect();
    this.output = undefined;
  }

  /**
   * Prononce la lettre `index` de `text`. Espaces et ponctuation font un silence.
   * On reçoit tout le texte car le son d'une lettre dépend de ses voisines.
   */
  say(text: string, index: number, shout = false): void {
    // Tant que le son n'a pas vraiment démarré, on se tait : sinon les syllabes
    // s'empilent et sortent toutes ensemble au réveil.
    if (this.context?.state !== 'running' || this.muted()) {
      return;
    }
    const letter = plainLetter(text[index]);

    if (isVowel(letter)) {
      // « ouuuh » est une seule syllabe : on la joue à la première voyelle du groupe.
      if (index > 0 && isVowel(plainLetter(text[index - 1]))) {
        return;
      }
      let group = '';
      for (let i = index; i < text.length && isVowel(plainLetter(text[i])); i++) {
        group += plainLetter(text[i]);
      }
      const sound = VOWEL_SOUNDS[group.slice(0, 2)] ?? VOWEL_SOUNDS[letter];
      this.sing(sound, 0.07 + group.length * 0.045, pitchAt(text, index, shout), 0.32);
    } else if (BREATHY.test(letter)) {
      this.breathe();
    } else if (/[a-z]/.test(letter)) {
      this.sing(HUMMED, 0.05, pitchAt(text, index, shout) * 0.95, 0.12);
    }
  }

  /** Son chanté : une onde riche, filtrée par les résonances de la bouche. */
  private sing(formants: [number, number], duration: number, pitch: number, loudness: number) {
    const context = this.context!;
    const start = context.currentTime;
    const volume = this.envelope(loudness, duration);

    const throat = context.createOscillator();
    throat.type = 'sawtooth';
    // Une onde toute douce en plus donne la rondeur du « hou » de hibou.
    const hoot = context.createOscillator();
    const hootVolume = context.createGain();
    hootVolume.gain.value = 0.25;
    hoot.connect(hootVolume).connect(volume);

    for (const frequency of formants) {
      const filter = context.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      filter.Q.value = 5;
      throat.connect(filter).connect(volume);
    }

    for (const oscillator of [throat, hoot]) {
      oscillator.frequency.setValueAtTime(pitch * 1.05, start);
      oscillator.frequency.linearRampToValueAtTime(pitch * 0.94, start + duration);
      oscillator.start(start);
      oscillator.stop(start + duration);
    }
  }

  /** Petit souffle pour « s », « t », « f »… */
  private breathe(): void {
    const context = this.context!;
    const source = context.createBufferSource();
    source.buffer = this.noise!;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3600;
    source.connect(filter).connect(this.envelope(0.07, 0.04));
    source.start(context.currentTime, 0, 0.04);
  }

  /** Volume qui monte puis redescend, sinon on entend des « clics ». */
  private envelope(peak: number, duration: number): GainNode {
    const context = this.context!;
    const start = context.currentTime;
    const volume = context.createGain();
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(peak, start + 0.012);
    volume.gain.linearRampToValueAtTime(0, start + duration);
    if (!this.output) {
      this.output = context.createGain();
      this.output.connect(context.destination);
    }
    volume.connect(this.output);
    return volume;
  }
}

/** "É" devient "e" : NFD sépare la lettre de son accent. */
function plainLetter(character: string): string {
  return character.normalize('NFD').charAt(0).toLowerCase();
}

function isVowel(letter: string): boolean {
  return /[aeiouy]/.test(letter);
}

/** Mélodie de la phrase : elle ondule, et monte à la fin d'une question. */
function pitchAt(text: string, index: number, shout: boolean): number {
  const wave = 1 + 0.12 * Math.sin(index * 0.55) + (Math.random() - 0.5) * 0.06;
  const isEnding = index / text.length > 0.7;
  const question = isEnding && text.trimEnd().endsWith('?') ? 1.2 : 1;
  return BASE_PITCH * wave * question * (shout ? 1.3 : 1);
}

function createNoise(context: AudioContext): AudioBuffer {
  const buffer = context.createBuffer(1, context.sampleRate / 10, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = Math.random() * 2 - 1;
  }
  return buffer;
}
