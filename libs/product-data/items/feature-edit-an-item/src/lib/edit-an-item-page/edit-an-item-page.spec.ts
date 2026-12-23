import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { provideItemsFakes } from '@marketplace/product-data/items/testing';
import { EditAnItemPage } from '../edit-an-item-page/edit-an-item-page';

describe(EditAnItemPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (screen.queryByLabelText(/^Name(?!\s*\w)/) as HTMLInputElement | null)
            ?.value,
      )
      .toBe(ONE.name);

    await fillInForm({ Name: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the item' }),
    );

    expect(
      await screen.findByText(
        'Saved. It goes out to the shop with the next update.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ItemRepositoryFake).getItems()).toMatchObject([
      { name: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the item' });
    TestBed.inject(ItemRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the item' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = itemMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideItemsFakes({ items: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(EditAnItemPage);
  }
});
