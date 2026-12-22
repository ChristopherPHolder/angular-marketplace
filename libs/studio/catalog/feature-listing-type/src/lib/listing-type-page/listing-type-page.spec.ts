import { Component, input, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import {
  FieldRegistryFake,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ListingTypePage } from './listing-type-page';

@Component({
  selector: 'studio-size-settings-fake',
  template: `<button (click)="require()">Always ask</button>`,
})
class SizeSettingsFake {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<unknown>();
  readonly valueChange = output<AttributeDefinition>();

  protected require(): void {
    this.valueChange.emit({ ...this.attribute(), onCard: true });
  }
}

describe(ListingTypePage, () => {
  it('changes a question, and what its type knows about it', async () => {
    openPage();

    await openQuestion(/^Size/);
    const drawer = within(screen.getByRole('dialog', { name: 'Size' }));
    const label = drawer.getByRole('textbox', { name: /What it says/ });
    await userEvent.clear(label);
    await userEvent.type(label, 'EU size{Tab}');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Always ask' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await save();

    await expect
      .poll(() => saved()?.['sneaker'].attributes[0])
      .toMatchObject({ name: 'size', label: 'EU size', onCard: true });
  });

  it('says how many sellers have to answer again', async () => {
    openPage();

    await openQuestion(/^Size/);

    expect(
      await screen.findByText(/2 of the 2 newest listings answer this/),
    ).toBeTruthy();
  });

  it('asks something new, and opens it', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask something else' }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: /What it says/ }),
      'Weight',
    );
    const number = screen.queryByRole('radio', { name: 'Number' });
    if (number) await userEvent.click(number);
    else {
      await userEvent.selectOptions(
        screen.getByRole('combobox', { name: /How it is answered/ }),
        'number',
      );
    }
    await userEvent.click(screen.getByRole('button', { name: 'Ask this' }));

    expect(await screen.findByRole('dialog', { name: 'Weight' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Done' }));
    await save();
    await expect
      .poll(() => saved()?.['sneaker'].attributes.at(-1))
      .toEqual({ name: 'weight', label: 'Weight', type: 'number' });
  });

  it('takes over what another kind asks', async () => {
    openPage('bag');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask something else' }),
    );
    await userEvent.type(
      screen.getByRole('searchbox', { name: 'Search the questions' }),
      'col',
    );
    await userEvent.click(screen.getByRole('button', { name: /Color/ }));
    await save();

    await expect
      .poll(() => saved()?.['bag'].attributes)
      .toEqual([
        { name: 'color', label: 'Color', type: 'colour', onCard: true },
      ]);
  });

  it('stops asking', async () => {
    openPage();

    await openQuestion(/^Color/);
    await userEvent.click(
      screen.getByRole('button', { name: 'Stop asking this' }),
    );
    await save();

    await expect
      .poll(() => saved()?.['sneaker'].attributes.map(({ name }) => name))
      .toEqual(['size']);
  });

  const openQuestion = async (name: RegExp) =>
    userEvent.click(await screen.findByRole('button', { name }));
  const save = () =>
    userEvent.click(screen.getByRole('button', { name: 'Save the draft' }));
  const saved = () => TestBed.inject(StudioBackendFake).saved.catalog;

  function openPage(kind?: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: { catalog: { bag: { label: 'Bag', attributes: [] } } },
        }),
        provideListingRepositoryFake(),
        provideFieldRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(FieldRegistryFake).setFields({
      'size/settings': SizeSettingsFake,
    });
    TestBed.inject(ListingRepositoryFake).setListings(
      listingMother.list(2, { type: 'sneaker', attributes: { size: '41' } }),
    );
    TestBed.createComponent(ListingTypePage).componentRef.setInput(
      'kindName',
      kind,
    );
  }
});
