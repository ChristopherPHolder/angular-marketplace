import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { ThingPage } from './thing-page';

describe(ThingPage, () => {
  it('can be compared as soon as it says what the listing says', async () => {
    openPage();
    expect(
      await screen.findAllByText(/both have to ask the same/),
    ).toHaveLength(2);

    await userEvent.click(
      screen.getByRole('button', { name: 'Ask something else' }),
    );
    await userEvent.click(screen.getByRole('button', { name: /^Size/ }));
    expect(screen.getAllByText(/both have to ask the same/)).toHaveLength(1);
    await save();

    await expect
      .poll(() => saved()?.attributes)
      .toMatchObject([{ name: 'size' }]);
    expect(saved()?.attributes[0].filter).toBeUndefined();
  });

  it('goes with everything until somebody takes a kind away', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Everything sold here' }),
    );
    await userEvent.click(screen.getByRole('checkbox', { name: 'Bag' }));
    expect(screen.queryByRole('link', { name: 'Bag' })).toBeNull();
    await save();

    await expect.poll(() => saved()?.goesWith).toEqual(['sneaker']);
  });

  it('keeps a name when somebody empties the field', async () => {
    openPage();
    const name = await screen.findByRole('textbox', {
      name: 'What it is called',
    });

    await userEvent.clear(name);
    await userEvent.tab();

    expect(screen.getByRole('heading', { name: 'My foot' })).toBeTruthy();
  });

  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.things?.['foot'];

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: {
            things: { foot: { label: 'My foot', attributes: [] } },
            catalog: { bag: { label: 'Bag', attributes: [] } },
          },
        }),
        provideFieldRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ThingPage);
  }
});
