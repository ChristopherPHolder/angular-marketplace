import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { NO_VERSIONS, Versions } from '@marketplace/selling/editor/util';
import { VersionMatrix } from './version-matrix';

describe(VersionMatrix, () => {
  it('makes a table out of two choices', async () => {
    const { versions } = mountMatrix();

    await choose('Size', 'S', 'M');
    await choose('Colour', 'Moss');
    await userEvent.type(await cell('M, Moss'), '4');
    await userEvent.tab();

    expect(versions().versions).toEqual([
      { values: ['S', 'Moss'], left: 0 },
      { values: ['M', 'Moss'], left: 4 },
    ]);
    expect(screen.getByText('4 pieces in all')).toBeInstanceOf(HTMLElement);
  });

  it('keeps how many there are when another size comes', async () => {
    const { versions } = mountMatrix({
      choices: [
        { name: 'Size', values: ['S'] },
        { name: 'Colour', values: ['Moss'] },
      ],
      versions: [{ values: ['S', 'Moss'], left: 7 }],
      colors: {},
    });

    await choose('Size', 'L');

    expect(versions().versions).toEqual([
      { values: ['S', 'Moss'], left: 7 },
      { values: ['L', 'Moss'], left: 0 },
    ]);
  });

  it('forgets the versions together with their choice', async () => {
    const { versions } = mountMatrix({
      choices: [{ name: 'Size', values: ['S', 'M'] }],
      versions: [
        { values: ['S'], left: 1 },
        { values: ['M'], left: 2 },
      ],
      colors: {},
    });

    await userEvent.click(
      screen.getByRole('button', { name: 'Remove this choice' }),
    );

    expect(versions()).toMatchObject({ choices: [], versions: [] });
  });

  async function choose(name: string, ...values: readonly string[]) {
    const add = screen.queryByRole('button', { name });
    if (add) await userEvent.click(add);
    const field = (await screen.findByRole('group', { name })).querySelector(
      'ds-tag-input input',
    );
    if (!(field instanceof HTMLElement)) throw new Error(`No field in ${name}`);
    await userEvent.type(field, values.map((one) => `${one}{Enter}`).join(''));
  }

  async function cell(name: string) {
    const input = await screen.findByLabelText(`How many of ${name}`);
    await userEvent.clear(input);
    return input;
  }

  function mountMatrix(start: Versions = NO_VERSIONS) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' })],
    });
    const { componentInstance } = TestBed.createComponent(Stock);
    componentInstance.versions.set(start);
    TestBed.tick();
    return { versions: componentInstance.versions };
  }
});

@Component({
  imports: [VersionMatrix],
  template: `<selling-version-matrix
    [value]="versions()"
    (changed)="versions.set($event)"
  />`,
})
class Stock {
  readonly versions = signal<Versions>(NO_VERSIONS);
}
