import { frenchHours, frenchYear } from './french';

describe('frenchHours', () => {
  it('passe au format 24 heures', () => {
    expect(frenchHours('4 PM – 9 AM')).toBe('16 h – 9 h');
    expect(frenchHours('12 AM – 12 PM')).toBe('0 h – 12 h');
    expect(frenchHours('9 AM – 4 PM & 9 PM – 4 AM')).toBe('9 h – 16 h et 21 h – 4 h');
  });

  it('traduit les mois et les journées entières', () => {
    expect(frenchHours('4 PM – 9 AM (Mar – Jun), All day (Sep – Nov)')).toBe(
      '16 h – 9 h (mars – juin), Toute la journée (sept. – nov.)',
    );
  });
});

describe('frenchYear', () => {
  it('traduit les dates des œuvres', () => {
    expect(frenchYear('circa 130 BCE')).toBe('vers 130 av. J.-C.');
    expect(frenchYear('17th century')).toBe('XVIIe siècle');
    expect(frenchYear('2nd century CE')).toBe('IIe siècle');
    expect(frenchYear('1642')).toBe('1642');
  });
});
