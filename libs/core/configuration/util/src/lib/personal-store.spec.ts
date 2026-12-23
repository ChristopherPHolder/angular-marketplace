import { TestBed } from '@angular/core/testing';
import {
  PersonalLayers,
  isOwnSubject,
  resolveSubject,
} from './personal-layers';
import { PersonalStore, personalSetting } from './personal-store';

const LAYERS: PersonalLayers = {
  market: { display: { density: 'comfortable', calm: false } },
  groups: [
    {
      id: 'trade',
      label: 'Trade',
      values: { display: { density: 'compact' } },
    },
    {
      id: 'staff',
      label: 'Staff',
      values: { 'table:orders': { hidden: ['a'] } },
    },
  ],
  person: { display: { calm: true } },
};

describe(resolveSubject, () => {
  it('lets the narrower layer win, value by value', () => {
    const { values, from } = resolveSubject(LAYERS, 'display');

    expect(values).toEqual({ density: 'compact', calm: true });
    expect(from).toEqual({ density: 'group:trade', calm: 'person' });
  });

  it('keeps prices and features out of reach of the person', () => {
    expect(isOwnSubject('table:orders')).toBe(true);
    expect(isOwnSubject('prices')).toBe(false);
    expect(isOwnSubject('features')).toBe(false);
  });
});

describe(personalSetting, () => {
  it('changes only one’s own share, and goes back to the group', () => {
    const store = TestBed.inject(PersonalStore);
    const keeper = vi.fn();
    store.keepWith(keeper);
    store.use(LAYERS);
    const density = personalSetting(store, 'display', (all) => all['density']);

    density.change({ density: 'comfortable' });
    expect(density()).toBe('comfortable');
    expect(density.from('density')).toBe('person');
    expect(keeper).toHaveBeenLastCalledWith('display', {
      calm: true,
      density: 'comfortable',
    });

    density.reset();
    expect(density()).toBe('compact');
  });
});
