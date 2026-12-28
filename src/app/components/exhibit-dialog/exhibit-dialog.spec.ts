import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Exhibit, Fossil } from '../../models/museum';
import { ExhibitsStore } from '../../services/exhibits.store';
import { ExhibitDialog } from './exhibit-dialog';

const fossil = (name: string, group: string | null): Fossil => ({
  id: `fossil:${name}`,
  wing: 'fossil',
  name,
  englishName: name,
  imageUrl: '',
  sellPrice: 1000,
  group,
});

const SKULL = fossil('Crâne de tricératops', 'Tricératops');
const TAIL = fossil('Queue de tricératops', 'Tricératops');
const AMBER = fossil('Ambre', null);

describe('ExhibitDialog', () => {
  it('raconte la pièce et propose celles du même squelette', async () => {
    // jsdom ne sait pas ouvrir une <dialog>.
    HTMLDialogElement.prototype.showModal = vi.fn();
    TestBed.configureTestingModule({
      providers: [{ provide: ExhibitsStore, useValue: { exhibits: signal([SKULL, TAIL, AMBER]) } }],
    });
    const fixture = TestBed.createComponent(ExhibitDialog);
    fixture.componentRef.setInput('exhibit', SKULL);
    const picked: Exhibit[] = [];
    fixture.componentInstance.picked.subscribe((exhibit) => picked.push(exhibit));
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('.note')?.textContent).toContain('Trois cornes');
    const related = page.querySelectorAll<HTMLButtonElement>('li button');
    expect(related.length).toBe(1);

    related[0].click();
    expect(picked).toEqual([TAIL]);
  });
});
