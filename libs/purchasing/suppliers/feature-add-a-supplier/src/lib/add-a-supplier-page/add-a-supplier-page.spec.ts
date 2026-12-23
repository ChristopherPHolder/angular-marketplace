import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SupplierRepositoryFake } from '@marketplace/entities/supplier/testing';
import { provideSuppliersFakes } from '@marketplace/purchasing/suppliers/testing';
import { AddASupplierPage } from '../add-a-supplier-page/add-a-supplier-page';

describe(AddASupplierPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      'Street and number': 'Harbour',
      City: 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({
      'Delivers within': 5,
      'Paid within': 5,
      'Smallest order': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
    );

    expect(
      await screen.findByText(
        'Added. Check their papers before the first order.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(SupplierRepositoryFake).getSuppliers()).toHaveLength(
      1,
    );
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(SupplierRepositoryFake).getSuppliers()).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      'Street and number': 'Harbour',
      City: 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({
      'Delivers within': 5,
      'Paid within': 5,
      'Smallest order': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change In a few words' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change In a few words' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'In a few words' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(SupplierRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Name: 'Harbour',
      Contact: 'Harbour',
      Email: 'ada@harbour.example',
      'Street and number': 'Harbour',
      City: 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'The details' });
    await fillInForm({
      'Delivers within': 5,
      'Paid within': 5,
      'Smallest order': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add them' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideSuppliersFakes({ suppliers: [] }), provideRouter([])],
    });
    TestBed.createComponent(AddASupplierPage);
  }
});
