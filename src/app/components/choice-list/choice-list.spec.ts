import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { ChoiceList } from './choice-list';

@Component({
  imports: [ChoiceList, ReactiveFormsModule],
  template: `<app-choice-list label="Lieu" [choices]="choices" [formControl]="control" />`,
})
class Host {
  readonly control = new FormControl<string | null>(null);
  readonly choices = [
    { value: null, label: 'Partout' },
    { value: 'Pond', label: 'Étang' },
    { value: 'Sea', label: 'Mer' },
  ];
}

describe('ChoiceList', () => {
  const setup = () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const button = page.querySelector('button')!;
    const press = (key: string) => {
      button.dispatchEvent(new KeyboardEvent('keydown', { key }));
      fixture.detectChanges();
    };
    return { fixture, page, button, press, control: fixture.componentInstance.control };
  };

  it('choisit à la souris', () => {
    const { fixture, page, button, control } = setup();
    button.click();
    fixture.detectChanges();
    page.querySelectorAll('li')[2].click();
    fixture.detectChanges();

    expect(control.value).toBe('Sea');
    expect(button.textContent).toContain('Mer');
    expect(page.querySelector('ul')).toBeNull();
  });

  it('choisit au clavier, et Échap ne change rien', () => {
    const { page, press, control } = setup();
    press('Enter');
    press('ArrowDown');
    press('Escape');
    expect(control.value).toBeNull();
    expect(page.querySelector('ul')).toBeNull();

    press('e'); // la première lettre de « Étang », sans l'accent
    press('Enter');
    expect(control.value).toBe('Pond');
  });

  it('suit le formulaire quand on efface les filtres', () => {
    const { fixture, button, control } = setup();
    control.setValue('Sea');
    fixture.detectChanges();
    expect(button.textContent).toContain('Mer');
    control.reset();
    fixture.detectChanges();
    expect(button.textContent).toContain('Partout');
  });
});
