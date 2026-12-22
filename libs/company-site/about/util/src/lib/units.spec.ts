import { Unit, UnitNode, chartOf } from './units';

const unit = (name: string, under?: string): Unit => ({
  name,
  decides: '',
  under,
});

describe(chartOf, () => {
  it('puts everybody below whom they answer to', () => {
    expect(
      draw([unit('Ropes', 'Deck'), unit('Bridge'), unit('Deck', 'Bridge')]),
    ).toEqual(['Bridge(Deck(Ropes()))']);
  });

  it('loses nobody who answers to somebody unknown', () => {
    expect(draw([unit('Bridge'), unit('Galley', 'Cook')])).toEqual([
      'Bridge()',
      'Galley()',
    ]);
  });

  it('survives a circle', () => {
    expect(
      draw([
        unit('Port', 'Starboard'),
        unit('Starboard', 'Port'),
        unit('Mast', 'Port'),
      ]),
    ).toEqual(['Port(Mast())', 'Starboard()']);
  });

  const draw = (units: readonly Unit[]) => chartOf(units).map(write);
  const write = ({ name, below }: UnitNode): string =>
    `${name}(${below.map(write).join()})`;
});
