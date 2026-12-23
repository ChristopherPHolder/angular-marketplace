import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { ThingsPage } from './things-page';

const foot = { label: 'My foot', attributes: [], goesWith: ['sneaker'] };

describe(ThingsPage, () => {
  it('starts with the questions of what is sold here', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add something people own' }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: /What it is called/ }),
      'My pair',
    );
    const model = screen.queryByRole('radio', { name: /^Sneaker, as/ });
    if (model) await userEvent.click(model);
    else
      await userEvent.selectOptions(
        screen.getByRole('combobox', { name: /Starts with/ }),
        'kind:sneaker',
      );
    await userEvent.click(screen.getByRole('button', { name: 'Make it' }));

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('studio/catalog/thing?thingName=my-pair');
    await save();
    await expect
      .poll(() => saved()?.['my-pair']?.attributes.map(({ name }) => name))
      .toEqual(['size', 'color']);
  });

  it('says what each goes with, and forgets one', async () => {
    openPage({ things: { foot, bike: { label: 'Bike', attributes: [] } } });

    expect(await screen.findByText('Goes with Sneaker')).toBeTruthy();
    expect(screen.getByText('Goes with everything sold here')).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Remove Bike' }));
    await save();
    await expect.poll(saved).toEqual({ foot });
  });

  it('only shows them to people who may look', async () => {
    openPage({ things: { foot } }, ['studio.catalog.view']);

    expect(await screen.findByRole('link', { name: 'My foot' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull();
  });

  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.things;

  function openPage(configuration = {}, permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration, permissions }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ThingsPage);
  }
});
