import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { ApiClientFake } from '@marketplace/core/api/testing';
import {
  contractMother,
  provideContractsFakes,
} from '@marketplace/purchase/contracts/testing';
import { MyContract } from '@marketplace/purchase/contracts/util';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { SalesContractPage } from './sales-contract-page';

const PATH = 'markets/wheels/areas/purchase/contracts/demo:7';

describe(SalesContractPage, () => {
  it('is a contract: who, what, on which conditions', async () => {
    openPage();

    const paper = within(await screen.findByRole('article'));
    expect(paper.getByRole('heading', { name: 'What is sold' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(paper.getByText(/Harbour Bikes sells to Ada Buyer/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(paper.getByText(/there before, for 12 months/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('is signed below, with the name we know', async () => {
    const api = openPage();
    api.onPost(`${PATH}/signatures`, contractMother.signed());

    await userEvent.type(await screen.findByLabelText('Place'), 'Eastmere');
    await userEvent.click(
      screen.getByRole('button', { name: 'Sign the contract' }),
    );

    expect(await screen.findByText(/^Both of you have signed/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { name: 'Ada Buyer', place: 'Eastmere' } },
    ]);
    expect(
      screen.queryByRole('button', { name: 'Something is missing' }),
    ).toBeNull();
  });

  it('asks both again after something was added', async () => {
    const api = openPage(contractMother.build({ side: 'seller' }));
    api.onPost(
      `${PATH}/additions`,
      contractMother.build({
        side: 'seller',
        signatures: [],
        additions: [{ side: 'seller', text: 'Without the basket' }],
      }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Something is missing' }),
    );

    await userEvent.type(
      await screen.findByLabelText('What should be in it as well?'),
      'Without the basket',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Put it in the contract' }),
    );

    expect(await screen.findByText('Without the basket')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      await screen.findByRole('button', { name: 'Sign the contract' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says why it can’t be signed any more', async () => {
    const api = openPage();
    api.fail('POST', `${PATH}/signatures`, 409, 'This order was called off');

    await userEvent.type(await screen.findByLabelText('Place'), 'Eastmere');
    await userEvent.click(
      screen.getByRole('button', { name: 'Sign the contract' }),
    );

    expect(await screen.findByText('This order was called off')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says so when it is gone', async () => {
    const api = openPage();
    api.fail('GET', PATH, 404);

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(contract: MyContract = contractMother.build()) {
    TestBed.configureTestingModule({
      providers: [
        provideContractsFakes([contract]),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:7' })) },
        },
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SalesContractPage);
    return api;
  }
});
