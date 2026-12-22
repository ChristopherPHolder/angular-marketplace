import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CellPipe } from './cell-pipe';

describe(CellPipe, () => {
  it.each([
    ['84000', { type: 'number', unit: 'km' }, '84,000 km'],
    ['a few', { type: 'number', unit: 'km' }, 'a few'],
    ['2024-03-01', { type: 'date' }, 'Mar 1, 2024'],
    ['2024-03', { type: 'date' }, 'March 2024'],
    ['Since 1978', { type: 'date' }, 'Since 1978'],
    ['no', { type: 'yes-no' }, 'No'],
    ['New brakes', { type: 'text' }, 'New brakes'],
    [undefined, { type: 'number' }, ''],
  ] as const)('writes %j as people read it', (cell, column, words) => {
    TestBed.configureTestingModule({
      providers: [CellPipe, provideMarket({ language: 'en' })],
    });

    expect(TestBed.inject(CellPipe).transform(cell, column)).toBe(words);
  });
});
