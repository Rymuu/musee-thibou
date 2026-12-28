import { TestBed } from '@angular/core/testing';

import { Artwork } from '../../models/museum';
import { Forgery } from './forgery';

const ARTWORK: Artwork = {
  id: 'art:Famous painting',
  wing: 'art',
  name: 'Toile célèbre',
  englishName: 'Famous painting',
  imageUrl: 'icon.png',
  renderUrl: 'real.png',
  fakeRenderUrl: 'fake.png',
  sellPrice: 1245,
  buyPrice: 4980,
  realTitle: 'Mona Lisa',
  artist: 'Leonardo da Vinci',
  year: '1503',
  medium: '',
  artType: 'Painting',
  description: '',
  hasFake: true,
  authenticity: '',
};

describe('Forgery', () => {
  const render = async (artwork: Artwork) => {
    const fixture = TestBed.createComponent(Forgery);
    fixture.componentRef.setInput('artwork', artwork);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  };

  it('montre la vraie et la fausse, avec la différence', async () => {
    const page = await render(ARTWORK);
    const sources = [...page.querySelectorAll('img')].map((image) => image.getAttribute('src'));

    expect(sources).toEqual(['real.png', 'fake.png']);
    expect(page.querySelector('.fake')?.textContent).toContain('sourcils sont levés');
  });

  it('ne montre qu’une image quand l’œuvre n’a pas de copie', async () => {
    const page = await render({ ...ARTWORK, hasFake: false, fakeRenderUrl: null });

    expect(page.querySelectorAll('img').length).toBe(1);
    expect(page.textContent).toContain('Toujours authentique');
  });
});
