import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exhibit } from '../../models/museum';
import { ExhibitSlider } from './exhibit-slider';

const piece = (name: string) =>
  ({ id: name, wing: 'fossil', name, imageUrl: '', sellPrice: 1, group: null }) as Exhibit;
const [A, B, C, D] = ['A', 'B', 'C', 'D'].map(piece);

describe('ExhibitSlider', () => {
  let fixture: ComponentFixture<ExhibitSlider>;

  const current = () => fixture.nativeElement.querySelector('.current h2').textContent;
  const arrow = (name: string): HTMLButtonElement => fixture.nativeElement.querySelector(name);
  const press = (key: string, target: EventTarget = document.body) => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    fixture.detectChanges();
  };
  const show = (exhibits: Exhibit[]) => {
    fixture.componentRef.setInput('exhibits', exhibits);
    fixture.detectChanges();
  };

  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    fixture = TestBed.createComponent(ExhibitSlider);
    show([A, B, C]);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('avance avec les boutons et s’arrête aux deux bouts', () => {
    expect(arrow('.previous').disabled).toBe(true);
    arrow('.next').click();
    arrow('.next').click();
    fixture.detectChanges();

    expect(current()).toBe('C');
    expect(arrow('.next').disabled).toBe(true);
  });

  it('avance au clavier, mais pas pendant qu’on écrit dans un champ', () => {
    press('ArrowRight');
    expect(current()).toBe('B');
    press('ArrowLeft');
    expect(current()).toBe('A');

    const field = document.body.appendChild(document.createElement('input'));
    press('ArrowRight', field);
    field.remove();
    expect(current()).toBe('A');
  });

  it('garde sa place quand la pièce cochée disparaît, repart du début sinon', () => {
    press('ArrowRight');
    show([A, C]);
    expect(current()).toBe('C');

    show([D, B, A, C]);
    expect(current()).toBe('D');
  });
});
