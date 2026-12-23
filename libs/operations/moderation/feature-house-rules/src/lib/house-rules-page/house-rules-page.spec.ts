import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  HOUSE_RULES_PATH,
  provideModerationFakes,
} from '@marketplace/operations/moderation/testing';
import { HouseRulesPage } from './house-rules-page';

describe(HouseRulesPage, () => {
  it('shows what a rule would do before it counts', async () => {
    const api = await mountPage();

    await changeTo('Shortest description', '200');

    await expect(
      screen.findByRole('heading', { name: /Found from now on/ }),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: 'Comet 3' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(saved(api)).toBeUndefined();
  });

  it('saves the rules', async () => {
    const api = await mountPage();

    await changeTo('Shortest description', '200');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the rules' }),
    );

    await expect
      .poll(() => saved(api))
      .toMatchObject({ shortestDescription: 200 });
    // From now on they are the rules, so nothing is new about them.
    await expect(
      screen.findByText(/Nothing changes for them/),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when saving failed', async () => {
    const api = await mountPage();
    api.onPut(HOUSE_RULES_PATH, () => {
      throw new Error('Out of order');
    });

    await changeTo('Shortest description', '200');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the rules' }),
    );

    expect((await screen.findByRole('alert')).textContent).toContain(
      'couldn’t save',
    );
    expect(
      screen.getByRole<HTMLInputElement>('spinbutton', {
        name: /Shortest description/,
      }).value,
    ).toBe('200');
  });

  it('lets people try words', async () => {
    await mountPage();

    await userEvent.type(
      screen.getByRole('textbox', { name: 'A description to try' }),
      'A fine replica, pay by wire transfer',
    );

    const hints = await screen.findByRole('list', {
      name: 'What our rules found',
    });
    expect(
      within(hints)
        .getAllByRole('listitem')
        .slice(0, 2)
        .map((one) => one.textContent?.trim()),
    ).toEqual([
      '“replica”: Copies of a brand',
      '“wire transfer”: Paid outside of here',
    ]);
  });

  async function mountPage() {
    TestBed.configureTestingModule({
      providers: [
        provideModerationFakes({
          listings: [
            listingMother.build({
              title: 'Comet 3',
              status: 'live',
              description:
                'Worn twice, still in its box, with both pairs of laces.',
            }),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(HouseRulesPage);
    await screen.findByText(/live listings/);
    return TestBed.inject(ApiClientFake);
  }

  async function changeTo(label: string, value: string): Promise<void> {
    const field = screen.getByRole('spinbutton', { name: new RegExp(label) });
    await userEvent.clear(field);
    await userEvent.type(field, value);
  }

  const saved = (api: ApiClientFake) =>
    api.writes.find(({ method }) => method === 'PUT')?.body;
});
