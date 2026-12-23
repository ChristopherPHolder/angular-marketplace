import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideOrderListsFakes } from '@marketplace/business/order-lists/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { EditAnOrderListPage } from '../edit-an-order-list-page/edit-an-order-list-page';

describe(EditAnOrderListPage, () => {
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
      await screen.findByRole('button', { name: 'Save the list' }),
    );

    expect(await screen.findByText('The list is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      TestBed.inject(CollectionRepositoryFake).getCollections(),
    ).toMatchObject([{ name: 'Something better' }]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the list' });
    TestBed.inject(CollectionRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the list' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = collectionMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideOrderListsFakes({ collections: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(EditAnOrderListPage);
  }
});
