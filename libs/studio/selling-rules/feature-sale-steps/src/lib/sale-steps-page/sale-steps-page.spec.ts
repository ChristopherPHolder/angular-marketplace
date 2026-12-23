import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellingRules } from '@marketplace/core/configuration/util';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { SaleStepsPage } from './sale-steps-page';

describe(SaleStepsPage, () => {
  it('sets what happens to a sale that waits, and tells the story of it', async () => {
    openPage();
    const [unpaid] = await screen.findAllByLabelText('If nothing happens');

    await userEvent.selectOptions(unpaid, 'cancel');
    const days = await screen.findByLabelText('After');
    await userEvent.clear(days);
    await userEvent.type(days, '5');

    await screen.findByText('Day 5');
    expect((await saved())?.deadlines).toEqual({
      placed: { days: 5, then: 'cancel' },
    });
  });

  it('never cancels what is on its way already', async () => {
    openPage();
    const rows = await screen.findAllByLabelText('If nothing happens');

    const shipped = within(rows[4]);

    expect(shipped.queryByText('Cancel the sale')).toBeNull();
    expect(shipped.getByText('Go on to “Delivered”')).toBeTruthy();
  });

  it('waits again when somebody takes it back', async () => {
    openPage({
      deadlines: { placed: { days: 5, then: 'remind' } },
      limits: { lowestPrice: 1 },
    });
    const [unpaid] = await screen.findAllByLabelText('If nothing happens');

    await userEvent.selectOptions(unpaid, 'wait');

    expect(await saved()).toEqual({ limits: { lowestPrice: 1 } });
  });

  const saved = async () => {
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );
    const backend = TestBed.inject(StudioBackendFake);
    await expect.poll(() => backend.saved.selling).toBeTruthy();
    return backend.saved.selling;
  };

  function openPage(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration: { selling } }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(SaleStepsPage);
  }
});
