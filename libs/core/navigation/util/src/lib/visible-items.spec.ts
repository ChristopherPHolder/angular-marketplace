import { NavigationItem } from '@marketplace/core/configuration/util';
import { visibleItems } from './visible-items';

describe(visibleItems, () => {
  const items: readonly NavigationItem[] = [
    { label: 'Search', path: 'search' },
    { label: 'Bag', path: 'bag', module: 'purchase/bag' },
    {
      label: 'Sales',
      path: 'sales',
      module: 'selling/sales',
      permission: 'selling.sales.view',
    },
  ];

  it('shows only what is for everyone when nothing is on or allowed', () => {
    expect(labels({ isOn: () => false, can: () => false })).toEqual(['Search']);
  });

  it('hides what the market switched off, whatever somebody may do', () => {
    const isOn = (module: string) => module === 'purchase/bag';

    expect(labels({ isOn, can: () => true })).toEqual(['Search', 'Bag']);
  });

  it('hides what somebody may not open, although the market has it', () => {
    expect(labels({ isOn: () => true, can: () => false })).toEqual([
      'Search',
      'Bag',
    ]);
  });

  it('keeps the order the market chose', () => {
    expect(labels({ isOn: () => true, can: () => true })).toEqual([
      'Search',
      'Bag',
      'Sales',
    ]);
  });

  function labels(situation: Parameters<typeof visibleItems>[1]) {
    return visibleItems(items, situation).map(({ label }) => label);
  }
});
