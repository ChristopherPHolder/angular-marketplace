import { Component } from '@angular/core';
import { injectWidget } from '@marketplace/core/widgets/util';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { WhenEmpty } from '@marketplace/product/basics/util';
import { injectListing } from './on-listing';

describe(injectListing, () => {
  it('knows what a listing says, and how the market counts it', async () => {
    const { read } = mountOnListing(Probe, {
      says: {
        weight: 1240,
        words: ['Quiet', 'Fast'],
        log: ['Oil | 2025-01-09'],
      },
      fields: {
        weight: { unit: 'kg' },
        log: {
          type: 'table',
          settings: {
            columns: [
              { name: 'what', label: 'What' },
              { name: 'day', label: 'Day', type: 'date' },
            ],
          },
        },
      },
    });

    await expect
      .poll(read)
      .toBe('shown 1240 kg Quiet, Fast [{"what":"Oil","day":"2025-01-09"}]');
  });

  it.each([
    [{}, 'empty', true],
    [{ nowhere: true }, 'nowhere', true],
    [{ options: { whenEmpty: 'say' } }, 'empty', false],
    [{ says: { weight: 3 }, refusal: 503 }, 'failed', false],
  ] as const)('is %j: %s', async (setup, state, isHidden) => {
    const { host, read } = mountOnListing(Probe, setup);

    await expect.poll(read).toMatch(new RegExp(`^${state}`));
    expect(host.hidden).toBe(isHidden);
  });

  it('loads again when asked', async () => {
    const { host, read, repository } = mountOnListing(Probe, {
      says: { weight: 3 },
      refusal: 503,
    });
    await expect.poll(read).toMatch(/^failed/);

    repository.refuse(undefined);
    host.click();

    await expect.poll(read).toMatch(/^shown/);
  });
});

@Component({
  selector: 'product-probe',
  template: `{{ on.state() }} {{ on.amount('weight')?.value }}
    {{ on.amount('weight')?.unit }} {{ on.texts('words').join(', ') }}
    {{ log() }}`,
  host: { '[hidden]': 'on.isHidden()', '(click)': 'on.retry()' },
})
class Probe {
  private readonly options = injectWidget<{ whenEmpty: WhenEmpty }>().options;
  protected readonly on = injectListing(
    this.options.whenEmpty ?? 'hide',
    () => this.on.amount('weight') !== undefined,
  );
  protected readonly log = () => JSON.stringify(this.on.lines('log').lines);
}
