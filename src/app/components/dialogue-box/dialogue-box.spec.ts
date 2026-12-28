import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogueBox } from './dialogue-box';

describe('DialogueBox', () => {
  let fixture: ComponentFixture<DialogueBox>;
  let finished: number;

  const text = () => fixture.nativeElement.querySelector('.text').textContent;
  const click = () => {
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    vi.useFakeTimers();
    // jsdom ne connaît pas matchMedia : on simule un visiteur qui accepte les animations.
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    finished = 0;
    fixture = TestBed.createComponent(DialogueBox);
    fixture.componentRef.setInput('speaker', 'Thibou');
    fixture.componentRef.setInput('lines', [{ text: 'Hou' }, { text: 'Bonjour' }]);
    fixture.componentInstance.finished.subscribe(() => finished++);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('écrit le texte lettre par lettre', () => {
    expect(text()).toBe('');
    vi.advanceTimersByTime(100);
    fixture.detectChanges();
    expect(text()).toBe('Ho');
  });

  it('complète la réplique au premier clic, passe à la suivante au second', () => {
    click();
    expect(text()).toBe('Hou');
    expect(finished).toBe(0);

    click();
    expect(text()).toBe('');

    click();
    expect(text()).toBe('Bonjour');
    expect(finished).toBe(1);
  });

  it('va droit à la fin quand on passe le dialogue', () => {
    fixture.nativeElement.querySelector('.skip').click();
    fixture.detectChanges();

    expect(text()).toBe('Bonjour');
    expect(finished).toBe(1);
    expect(fixture.nativeElement.querySelector('.skip')).toBeNull();
  });
});
