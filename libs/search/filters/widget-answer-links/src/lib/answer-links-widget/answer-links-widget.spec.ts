import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { AnswerLinksOptions } from '../answer-links-options';
import { AnswerLinksWidget } from './answer-links-widget';

describe(AnswerLinksWidget, () => {
  it('leads to those with an answer, the most common first', async () => {
    mountAnswerLinks();

    const links = await screen.findAllByRole('link');

    expect(links.map(({ textContent }) => textContent?.trim())).toEqual([
      expect.stringMatching(/^Gas\s*2$/),
      expect.stringMatching(/^Heat pump\s*1$/),
    ]);
    expect(links[1]).toHaveProperty(
      'search',
      '?f.heating=Heat%20pump&f.type=home',
    );
  });

  it('leaves out what is no place to go to', async () => {
    mountAnswerLinks({ without: ['Gas'] });

    expect(await screen.findAllByRole('link')).toHaveLength(1);
  });

  it('shows what the market drew, in its order, and nothing that leads nowhere', async () => {
    mountAnswerLinks({
      answers: [
        { answer: 'Wood' },
        { answer: 'Heat pump', label: 'Heat pumps' },
        { answer: 'Gas' },
      ],
    });

    const links = await screen.findAllByRole('link');

    expect(links.map(({ textContent }) => textContent?.trim())).toEqual([
      expect.stringContaining('Heat pumps'),
      expect.stringContaining('Gas'),
    ]);
  });

  function mountAnswerLinks(options: Partial<AnswerLinksOptions> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({
          options: { type: 'home', attribute: 'heating', ...options },
        }),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    useMarket({ market: 'wheels' });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/search',
      answerSearch(
        ['Heat pump', 'Gas', 'Gas'].map((heating, index) => ({
          ...listingMother.build({ id: `demo:${index + 1}`, type: 'home' }),
          heating,
        })),
        { facets: ['heating'] },
      ),
    );
    TestBed.createComponent(AnswerLinksWidget);
  }
});
