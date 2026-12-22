import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { EscrowExplainerOptions } from '../escrow-explainer-options';
import { EscrowExplainerSettings } from '../escrow-explainer-settings/escrow-explainer-settings';
import { EscrowExplainerWidget } from '../escrow-explainer-widget/escrow-explainer-widget';

describe(EscrowExplainerWidget, () => {
  it('numbers the steps in their order', async () => {
    mountEscrowExplainer();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*You have a look/);
  });

  it('says what matters', async () => {
    mountEscrowExplainer();

    expect((await screen.findAllByText('You pay us')).length).toBeGreaterThan(
      0,
    );
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountEscrowExplainer(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(EscrowExplainerWidget);
  }

  function mountSettings(options: Partial<EscrowExplainerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<EscrowExplainerOptions>) => void>();
    TestBed.createComponent(EscrowExplainerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
